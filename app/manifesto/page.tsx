    import Link from "next/link";
    import { ArrowRight } from "lucide-react";
    import Reveal from "@/components/Reveal";
    import CrossMark from "@/components/CrossMark";
    import { BurgundyGlow } from "@/components/Backgrounds";
    import BackLink from "@/components/BackLink";

    export const metadata = {
    title: "Manifesto — SAINT",
    description: "What SAINT stands for. The motion never ends.",
    };

    const principles = [
    { title: "Faith", text: "Belief before proof" },
    { title: "Grind", text: "The unseen hours" },
    { title: "Purpose", text: "Why you started" },
    { title: "Motion", text: "Forward, always" },
    { title: "Legacy", text: "What outlives you" },
    ];

    export default function ManifestoPage() {
    return (
        <main className="relative isolate min-h-screen overflow-hidden bg-obsidian px-[6vw] pt-36 pb-28 text-ivory">
        <BurgundyGlow />

        <div className="mx-auto max-w-3xl">
            <BackLink />
            <Reveal>
            <CrossMark className="h-10 w-auto text-ivory/80" />
            </Reveal>
            <Reveal delay={80}>
            <span className="mt-8 block text-xs font-bold tracking-[0.3em] uppercase text-burgundy-bright">
                Our manifesto
            </span>
            </Reveal>
            <Reveal delay={160}>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">
                Slow is still moving. Stopped is the only sin.
            </h1>
            </Reveal>
            <Reveal>
            <p className="mt-8 text-lg leading-relaxed text-ivory-dim">
                You may slow down, but you never stop moving. Every stitch carries the weight of the work
                it took to get here.
            </p>
            </Reveal>
            <Reveal>
            <p className="mt-5 text-lg leading-relaxed text-ivory-dim">
                SAINT is premium streetwear built for people carrying something heavier than fabric.
            </p>
            </Reveal>

            {/* Add the founders' own story here: one or two short paragraphs in their words. */}

            <div className="mt-16 border-t border-ivory/10">
            {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 60}>
                <div className="flex items-baseline gap-5 border-b border-ivory/10 py-6">
                    <span className="text-[11px] tracking-widest text-burgundy-bright">0{i + 1}</span>
                    <span className="font-display text-3xl sm:text-4xl">{p.title}</span>
                    <span className="ml-auto text-right text-sm text-ivory-dim">{p.text}</span>
                </div>
                </Reveal>
            ))}
            </div>

            <Reveal>
            <Link
                href="/shop"
                className="mt-14 inline-flex items-center gap-2 border border-ivory/25 px-7 py-3.5 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-ivory hover:text-obsidian"
            >
                Shop the collection <ArrowRight className="h-4 w-4" />
            </Link>
            </Reveal>
        </div>
        </main>
    );
}