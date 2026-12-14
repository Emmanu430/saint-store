    import Reveal from "@/components/Reveal";
    import { BurgundyGlow } from "@/components/Backgrounds";
    import { RADIO } from "@/lib/radio";
    import BackLink from "@/components/BackLink";

    export const metadata = {
    title: "SAINT Radio — SAINT",
    description: "The sound of the movement.",
    };

    const bars = [0, 0.25, 0.1, 0.4, 0.15, 0.3, 0.05];

    export default function RadioPage() {
    return (
        <main className="relative isolate min-h-screen overflow-hidden bg-obsidian px-[6vw] pt-36 pb-28 text-ivory">
        <BurgundyGlow />

        <div className="mx-auto max-w-2xl">
            <BackLink />
            <Reveal>
            <div aria-hidden className="flex h-8 items-end gap-1">
                {bars.map((delay, i) => (
                <span
                    key={i}
                    className="h-full w-1 origin-bottom animate-eq bg-burgundy-bright"
                    style={{ animationDelay: `${delay}s`, animationDuration: `${0.8 + (i % 3) * 0.25}s` }}
                />
                ))}
            </div>
            
            </Reveal>

            <Reveal delay={80}>
            <span className="mt-8 block text-xs font-bold tracking-[0.3em] uppercase text-burgundy-bright">
                SAINT Radio
            </span>
            </Reveal>
            <Reveal delay={160}>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">The sound of the movement</h1>
            </Reveal>
            <Reveal>
            <p className="mt-6 text-lg leading-relaxed text-ivory-dim">
                The music behind the brand. Press play and keep moving.
            </p>
            </Reveal>

            {/* <Reveal>
            <div className="mt-10">
                {RADIO.playlistId ? (
                <iframe
                    title="SAINT Radio playlist"
                    src={`https://open.spotify.com/embed/playlist/${encodeURIComponent(
                    RADIO.playlistId
                    )}?utm_source=generator&theme=0`}
                    width="100%"
                    height="352"
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    className="rounded-xl border-0"
                />
                ) : (
                <div className="border border-dashed border-ivory/25 bg-charcoal/60 px-6 py-10 text-center">
                    <p className="font-display text-2xl">The playlist is on its way</p>
                    <p className="mt-2 text-sm text-ivory-dim">Check back soon.</p>
                </div>
                )}
            </div>
            </Reveal> */}
            <Reveal>
                <p className="mt-10 text-sm text-ivory-dim">
                    The player is at the bottom of every page. Press play and keep browsing.
                </p>
                </Reveal>
        </div>
        </main>
    );
}