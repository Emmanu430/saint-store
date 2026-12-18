    import { redirect } from "next/navigation";
    import { auth } from "@/auth";
    import { prisma } from "@/lib/prisma";
    import UsernameForm from "@/components/UsernameForm";

    export default async function AccountPage() {
    const session = await auth();
    if (!session?.user?.id) redirect("/login?next=/account");

    const user = await prisma.user.findUnique({
        where: { id: Number(session.user.id) },
        select: { username: true, email: true },
    });

    return (
        <main className="min-h-screen px-[6vw] pt-36 pb-28 bg-obsidian text-ivory">
        <div className="mx-auto max-w-md">
            <h1 className="font-display text-4xl">Your account</h1>
            <p className="mt-2 text-sm text-ivory-dim">{user?.email}</p>
            <div className="mt-10">
            <UsernameForm current={user?.username} />
            </div>
        </div>
        </main>
    );
}