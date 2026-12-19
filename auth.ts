    import NextAuth from "next-auth";
    import Credentials from "next-auth/providers/credentials";
    import bcrypt from "bcryptjs";
    import { prisma } from "@/lib/prisma";

    export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
        credentials: {
            email: { label: "Email", type: "email" },
            password: { label: "Password", type: "password" },
        },
        authorize: async (credentials) => {
            const user = await prisma.user.findUnique({
            where: { email: credentials.email as string },
            });
            if (!user) return null;

            const valid = await bcrypt.compare(
            credentials.password as string,
            user.password
            );
            if (!valid) return null;

            return {
            id: String(user.id),
            email: user.email,
            name: user.name,
            username: user.username,
            };
        },
        }),
    ],
    pages: {
        signIn: "/login",
    },
    callbacks: {
        async jwt({ token, user, trigger }) {
        if (user) {
            token.id = user.id;
            token.username = (user as { username?: string | null }).username ?? null;
        }

        // After the username is edited, reload it from the database
        if (trigger === "update" && token.id) {
            const fresh = await prisma.user.findUnique({
            where: { id: Number(token.id) },
            select: { username: true },
            });
            // console.log("jwt update, DB username:", fresh?.username);
            token.username = fresh?.username ?? null;
        }

        return token;
        },
        async session({ session, token }) {
        if (session.user) {
            session.user.id = token.id as string;
            session.user.username = (token.username as string | null) ?? null;
        }
        return session;
        },
    },
});