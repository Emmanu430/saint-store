    "use client";
    import { useState } from "react";
    import { ArrowRight, Check } from "lucide-react";

    export default function SubscribeForm() {
    const [email, setEmail] = useState("");
    const [website, setWebsite] = useState(""); // honeypot
    const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
    const [msg, setMsg] = useState("");

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setState("loading");
        setMsg("");
        try {
        const res = await fetch("/api/subscribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, website }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            setState("error");
            setMsg(data.error || "Something went wrong.");
            return;
        }
        setState("done");
        setEmail("");
        } catch {
        setState("error");
        setMsg("Network error. Please try again.");
        }
    };

    if (state === "done") {
        return (
        <p className="flex max-w-md items-center gap-2 text-sm text-ivory">
            <Check className="h-4 w-4 shrink-0 text-burgundy-bright" />
            You&apos;re in. We&apos;ll tell you when the next drop lands.
        </p>
        );
    }

    return (
        <form onSubmit={submit} className="w-full max-w-md">
        <label
            htmlFor="subscribe-email"
            className="mb-2 block text-[11px] tracking-[0.25em] uppercase text-ivory-dim"
        >
            Join the movement
        </label>
        <div className="flex">
            <input
            id="subscribe-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="min-w-0 flex-1 border border-ivory/15 bg-obsidian px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-bright"
            />
            <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
            />
            <button
            disabled={state === "loading"}
            className="inline-flex cursor-pointer items-center gap-2 bg-burgundy px-5 text-[11px] font-bold tracking-widest uppercase transition-colors hover:bg-burgundy-bright disabled:opacity-50"
            >
            {state === "loading" ? (
                "..."
            ) : (
                <>
                Join <ArrowRight className="h-4 w-4" />
                </>
            )}
            </button>
        </div>
        {state === "error" && <p className="mt-2 text-xs text-burgundy-bright">{msg}</p>}
        <p className="mt-2 text-[11px] text-gunmetal">Early word on new drops. Nothing else.</p>
        </form>
    );
}