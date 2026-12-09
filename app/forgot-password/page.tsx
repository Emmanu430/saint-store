    "use client";
    import { useState } from "react";
    import Link from "next/link";

    export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
        const res = await fetch("/api/forgot-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            setError(data.error || "Something went wrong. Please try again.");
            return;
        }
        setSent(true);
        } catch {
        setError("Network error. Please try again.");
        } finally {
        setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center px-[6vw] pt-20 pb-10 bg-obsidian text-ivory">
        <div className="w-full max-w-sm bg-charcoal border border-ivory/10 p-8">
            <h1 className="font-display text-3xl text-center">SAINT</h1>
            <p className="text-center text-ivory-dim text-xs mt-2 mb-8">Reset your password</p>

            {sent ? (
            <p className="text-center text-sm text-ivory-dim">
                If an account exists for that email, a reset link is on its way. It can take a minute, so
                check your spam or promotions folder too.
            </p>
            ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {error && <p className="text-xs text-burgundy-bright text-center">{error}</p>}
                <div>
                <label className="block text-[10px] tracking-widest uppercase text-ivory-dim mb-1.5">
                    Email
                </label>
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-bright"
                />
                </div>
                <button
                disabled={loading}
                className="mt-2 bg-burgundy hover:bg-burgundy-bright disabled:opacity-50 transition-colors py-3.5 text-xs tracking-widest uppercase font-bold"
                >
                {loading ? "Sending..." : "Send Reset Link"}
                </button>
            </form>
            )}

            <Link
            href="/login"
            className="mt-6 block text-center text-xs text-ivory-dim hover:text-ivory underline"
            >
            Back to sign in
            </Link>
        </div>
        </main>
    );
}