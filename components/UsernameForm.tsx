    "use client";

    import { useState } from "react";
    import { useSession } from "next-auth/react";
    import { useRouter } from "next/navigation";
    import { isValidUsername, normalizeUsername } from "@/lib/username";

    export default function UsernameForm({ current }: { current?: string | null }) {
    const { update } = useSession();
    const router = useRouter();
    const [value, setValue] = useState(current ?? "");
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    async function save(e: React.FormEvent) {
        e.preventDefault();
        const clean = normalizeUsername(value);

        if (!isValidUsername(clean)) {
        setMessage("3–20 letters, numbers or underscores.");
        return;
        }

        setSaving(true);
        setMessage("");

        // Step 1: save to the database
        try {
        const res = await fetch("/api/account/username", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: clean }),
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
            setMessage(data.error ?? "Something went wrong.");
            return;
        }
        setValue(clean);
        } catch {
        setMessage("Couldn't reach the server. Check your connection and try again.");
        return;
        } finally {
        setSaving(false);
        }

        // Step 2: refresh the navbar. If this fails, the save still counts.
        try {
        await update();
        router.refresh();
        setMessage("Username saved.");
        } catch {
        setMessage("Username saved. Reload the page to see it in the menu.");
        }
    }

    return (
        <form onSubmit={save} className="flex flex-col gap-4">
        <label className="block text-[10px] tracking-widest uppercase text-ivory-dim">
            Username
        </label>
        <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="your_handle"
            className="w-full bg-obsidian border border-ivory/15 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-bright"
        />
        <button
            disabled={saving}
            className="bg-burgundy hover:bg-burgundy-bright disabled:opacity-50 transition-colors py-3.5 text-xs tracking-widest uppercase font-bold"
        >
            {saving ? "Saving..." : "Save username"}
        </button>
        {message && <p className="text-xs text-ivory-dim">{message}</p>}
        </form>
    );
}