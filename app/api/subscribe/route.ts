    import { NextResponse } from "next/server";
    import { prisma } from "@/lib/prisma";

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // retries cover the moment Neon is waking up
    async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
    let lastErr: unknown;
    for (let i = 0; i < tries; i++) {
        try {
        return await fn();
        } catch (err) {
        lastErr = err;
        if (i < tries - 1) await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
        }
    }
    throw lastErr;
    }

    export async function POST(req: Request) {
    try {
        const body = await req.json().catch(() => ({}));

        // hidden field that only bots fill in: pretend it worked
        if (body.website) return NextResponse.json({ success: true });

        const email = String(body.email ?? "").trim().toLowerCase();
        if (!EMAIL_RE.test(email) || email.length > 254) {
        return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
        }

        await withRetry(() =>
        prisma.subscriber.upsert({
            where: { email },
            update: {},
            create: { email },
        })
        );

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Subscribe failed:", err);
        return NextResponse.json(
        { error: "Couldn't save your email right now. Please try again." },
        { status: 500 }
        );
    }
}