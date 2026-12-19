    import { NextResponse } from "next/server";
    import { auth } from "@/auth";
    import { prisma } from "@/lib/prisma";
    import { isValidUsername, normalizeUsername } from "@/lib/username";

    export async function PATCH(req: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    }

    const { username } = await req.json();
    const cleanUsername = normalizeUsername(String(username ?? ""));

    if (!isValidUsername(cleanUsername)) {
        return NextResponse.json(
        { error: "Username must be 3-20 letters, numbers or underscores" },
        { status: 400 }
        );
    }

    const taken = await prisma.user.findFirst({
    where: {
        username: { equals: cleanUsername, mode: "insensitive" },
        NOT: { id: Number(session.user.id) },
    },
    });
    if (taken) {
    return NextResponse.json({ error: "That username is taken" }, { status: 409 });
}

    await prisma.user.update({
        where: { id: Number(session.user.id) },
        data: { username: cleanUsername },
    });

    return NextResponse.json({ username: cleanUsername });
    }