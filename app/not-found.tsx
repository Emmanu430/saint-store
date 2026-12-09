    import Link from "next/link";
    import { ArrowRight } from "lucide-react";
    import CrossMark from "@/components/CrossMark";
    import { DriftingCrosses } from "@/components/Backgrounds";

    export default function NotFound() {
    return (
        <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-obsidian px-[6vw] pt-28 pb-20 text-center text-ivory">
        <DriftingCrosses />

        <CrossMark className="h-16 w-auto animate-float-soft text-ivory/80" />
        <p className="mt-8 text-[11px] font-bold tracking-[0.3em] uppercase text-burgundy-bright">Error 404</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Lost and found</h1>
        <p className="mt-4 max-w-sm text-sm text-ivory-dim">
            We looked everywhere. This page didn&apos;t make it into the drop.
        </p>

        <div className="mt-8 w-full max-w-xs space-y-1.5 border border-dashed border-ivory/25 bg-charcoal/60 p-4 text-left text-[11px] tracking-widest uppercase">
            <div className="flex justify-between"><span className="text-ivory-dim">Item</span><span>This page</span></div>
            <div className="flex justify-between"><span className="text-ivory-dim">Status</span><span>Not found</span></div>
            <div className="flex justify-between"><span className="text-ivory-dim">Last seen</span><span>Nowhere</span></div>
            <div className="flex justify-between"><span className="text-ivory-dim">Reward</span><span>Keep moving</span></div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
            href="/"
            className="border border-ivory/25 px-6 py-3 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-ivory hover:text-obsidian"
            >
            Back home
            </Link>
            <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-burgundy px-6 py-3 text-xs font-bold tracking-[0.2em] uppercase transition-colors hover:bg-burgundy-bright"
            >
            Shop the collection <ArrowRight className="h-4 w-4" />
            </Link>
        </div>
        </main>
    );
}