    import { NextResponse } from "next/server";
    import crypto from "crypto";
    import { prisma } from "@/lib/prisma";
    import { transporter } from "@/lib/mailer";
    import { withRetry } from "@/lib/retry";

    const hash = (t: string) => crypto.createHash("sha256").update(t).digest("hex");

    export async function POST(req: Request) {
    try {
        const body = await req.json().catch(() => ({}));
        const email = String(body.email ?? "").trim().toLowerCase();
        if (!email) return NextResponse.json({ success: true });

        // case-insensitive, so "Alabi@Gmail.com" and "alabi@gmail.com" both match
        const user = await withRetry(() =>
        prisma.user.findFirst({ where: { email: { equals: email, mode: "insensitive" } } })
        );

        // unknown email: say nothing, so nobody can probe which emails have accounts
        if (!user) return NextResponse.json({ success: true });

        // cooldown: a link was issued under a minute ago, don't send another
        if (user.resetTokenExpiry && user.resetTokenExpiry.getTime() - Date.now() > 29 * 60 * 1000) {
        return NextResponse.json({ success: true });
        }

        const token = crypto.randomBytes(32).toString("hex");
        await withRetry(() =>
        prisma.user.update({
            where: { id: user.id },
            data: {
            resetToken: hash(token), // only the hash is stored
            resetTokenExpiry: new Date(Date.now() + 30 * 60 * 1000),
            },
        })
        );

        const appUrl =
        (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/$/, "") || new URL(req.url).origin;
        const resetUrl = `${appUrl}/reset-password?token=${token}`;

        await transporter.sendMail({
        from: `"SAINT" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: "Reset your SAINT password",
        text: `You asked to reset your SAINT password.\n\nOpen this link (valid for 30 minutes):\n${resetUrl}\n\nIf you didn't ask for this, ignore this email.`,
        html: `
            <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;color:#111">
            <h2 style="margin:0 0 12px">Reset your SAINT password</h2>
            <p>You asked to reset your password. This link works for 30 minutes.</p>
            <p><a href="${resetUrl}" style="display:inline-block;background:#5c0f16;color:#f2ede4;padding:12px 20px;text-decoration:none;letter-spacing:1px">RESET PASSWORD</a></p>
            <p style="color:#666;font-size:12px">If you didn't ask for this, ignore this email.</p>
            </div>`,
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Forgot password failed:", err);
        return NextResponse.json(
        { error: "We couldn't send the email right now. Please try again in a minute." },
        { status: 500 }
        );
    }
}