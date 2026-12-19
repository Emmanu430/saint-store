    import { NextResponse } from "next/server";
    import bcrypt from "bcryptjs";
    import { prisma } from "@/lib/prisma";
    import { isValidUsername, normalizeUsername } from "@/lib/username";

    export async function POST(req: Request) {
    const { username, email, password } = await req.json();

    if (!username || !email || !password) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const cleanUsername = normalizeUsername(String(username));
    if (!isValidUsername(cleanUsername)) {
        return NextResponse.json(
        { error: "Username must be 3-20 letters, numbers or underscores" },
        { status: 400 }
        );
    }

    if (password.length < 8) {
        return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
    }

    const [emailTaken, usernameTaken] = await Promise.all([
        prisma.user.findUnique({ where: { email } }),
        prisma.user.findFirst({
        where: { username: { equals: cleanUsername, mode: "insensitive" } },
        }),
    ]);

    if (emailTaken) {
        return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }
    if (usernameTaken) {
        return NextResponse.json({ error: "That username is taken" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: { username: cleanUsername, email, password: hashedPassword },
    });

    return NextResponse.json({ id: user.id, email: user.email, username: user.username });
}