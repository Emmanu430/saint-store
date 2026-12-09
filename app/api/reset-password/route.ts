    import { NextResponse } from "next/server";
    import crypto from "crypto";
    import bcrypt from "bcryptjs";
    import { prisma } from "@/lib/prisma";
    import { withRetry } from "@/lib/retry";

    const hash = (t: string) => crypto.createHash("sha256").update(t).digest("hex");

    export async function POST(req: Request) {
    try {
        const body = await req.json().catch(() => ({}));
        const { token, password } = body;

        if (typeof token !== "string" || typeof password !== "string") {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
        }
        if (password.length < 8) {
        return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
        }

        const user = await withRetry(() =>
        prisma.user.findFirst({
            where: { resetToken: hash(token), resetTokenExpiry: { gt: new Date() } },
        })
        );
        if (!user) {
        return NextResponse.json({ error: "This reset link is invalid or has expired." }, { status: 400 });
        }

        const hashed = await bcrypt.hash(password, 10);
        await withRetry(() =>
        prisma.user.update({
            where: { id: user.id },
            data: { password: hashed, resetToken: null, resetTokenExpiry: null },
        })
        );

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Reset password failed:", err);
        return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
    }
}