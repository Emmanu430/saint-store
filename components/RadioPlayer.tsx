    "use client";

    import { useState } from "react";
    import { RADIO } from "@/lib/radio";

    export default function RadioPlayer() {
    const [open, setOpen] = useState(true);

    if (!RADIO.playlistId) return null;

    return (
        <div
        className={`fixed inset-x-0 bottom-0 z-[60] transition-transform duration-500 ease-out ${
            open ? "translate-y-0" : "translate-y-[calc(100%-1.75rem)]"
        }`}
        >
        <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mx-auto flex h-7 w-full items-center justify-center gap-2 bg-burgundy text-[10px] tracking-[0.25em] uppercase text-ivory cursor-pointer"
        >
            SAINT Radio {open ? "▾" : "▴"}
        </button>
        <iframe
            title="SAINT Radio"
            src={`https://open.spotify.com/embed/playlist/${encodeURIComponent(
            RADIO.playlistId
            )}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            loading="eager"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            className="block border-0"
        />
        <a
        href={`https://open.spotify.com/playlist/${RADIO.playlistId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-burgundy text-center text-[10px] tracking-[0.25em] uppercase text-ivory py-1"
        >
        Open on Spotify
</a>
        </div>
    );
    }

