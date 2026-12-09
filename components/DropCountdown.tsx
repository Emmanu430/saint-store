    "use client";
    import { useEffect, useState } from "react";
    import Link from "next/link";
    import { DROP } from "@/lib/drop";

    const pad = (n: number) => String(n).padStart(2, "0");
    const DAY = 86_400_000;

    export default function DropCountdown({ className = "" }: { className?: string }) {
    const [now, setNow] = useState<number | null>(null);

    useEffect(() => {
        setNow(Date.now());
        const t = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(t);
    }, []);

    if (!DROP.date || now === null) return null;
    const target = new Date(DROP.date).getTime();
    if (Number.isNaN(target)) return null;

    const diff = target - now;

    if (diff <= 0) {
        if (-diff > DAY) return null; // hide a day after launch
        return (
        <div className={`border border-burgundy-bright/50 bg-burgundy/30 px-5 py-6 text-center ${className}`}>
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-burgundy-bright">{DROP.name}</p>
            <p className="mt-2 font-display text-3xl">The drop is live</p>
            <Link
            href="/shop"
            className="mt-4 inline-block border border-ivory/25 px-6 py-3 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-ivory hover:text-obsidian"
            >
            Shop now
            </Link>
        </div>
        );
    }

    const s = Math.floor(diff / 1000);
    const units = [
        ["Days", Math.floor(s / 86400)],
        ["Hours", Math.floor((s % 86400) / 3600)],
        ["Min", Math.floor((s % 3600) / 60)],
        ["Sec", s % 60],
    ] as const;

    return (
        <div
        role="timer"
        aria-label={`Countdown to ${DROP.name}`}
        className={`border border-ivory/10 bg-charcoal/60 px-5 py-6 text-center ${className}`}
        >
        <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-burgundy-bright">{DROP.name}</p>
        <div className="mt-4 flex items-start justify-center gap-4 sm:gap-8">
            {units.map(([label, value]) => (
            <div key={label} className="min-w-12">
                <span className="block font-display text-4xl tabular-nums sm:text-5xl">{pad(value)}</span>
                <span className="mt-1 block text-[10px] tracking-[0.25em] uppercase text-ivory-dim">{label}</span>
            </div>
            ))}
        </div>
        </div>
    );
}