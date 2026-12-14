    "use client";
    import { createPortal } from "react-dom";
    import { useEffect, useRef, useState } from "react";
    import Image from "next/image";
    import { X, ChevronLeft, ChevronRight } from "lucide-react";
    import { gsap } from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";

    gsap.registerPlugin(ScrollTrigger);

    type Size = "portrait" | "landscape" | "square" | "oversized";

    // Add a `credit` (collection or product name) to any frame later.
    const frames: { src: string; size: Size; credit?: string }[] = [
    { src: "/lookbook/img1.jpg", size: "portrait" },
    { src: "/lookbook/img2.jpg", size: "landscape" },
    { src: "/lookbook/img3.jpg", size: "square" },
    { src: "/lookbook/img4.jpg", size: "portrait" },
    { src: "/lookbook/img5.jpg", size: "landscape" },
    { src: "/lookbook/img6.jpg", size: "oversized" },
    { src: "/lookbook/img7.jpg", size: "portrait" },
    { src: "/lookbook/img8.jpg", size: "square" },
    { src: "/lookbook/img9.jpg", size: "landscape" },
    { src: "/lookbook/img10.jpg", size: "portrait" },
    { src: "/lookbook/img11.jpg", size: "square" },
    { src: "/lookbook/img12.jpg", size: "landscape" },
    { src: "/lookbook/img13.jpg", size: "portrait" },
    { src: "/lookbook/img14.jpg", size: "oversized" },
    { src: "/lookbook/img15.jpg", size: "square" },
    { src: "/lookbook/img16.jpg", size: "portrait" },
    ];

    const widths: Record<Size, string> = {
    portrait: "w-[72vw] md:w-[24vw]",
    landscape: "w-[84vw] md:w-[40vw]",
    square: "w-[72vw] md:w-[30vw]",
    oversized: "w-[88vw] md:w-[54vw]",
    };

    export default function LookbookClient() {
    const [active, setActive] = useState<number | null>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    // Lightbox keyboard controls
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
        if (active === null) return;
        if (e.key === "Escape") setActive(null);
        if (e.key === "ArrowRight") setActive((a) => (a! + 1) % frames.length);
        if (e.key === "ArrowLeft") setActive((a) => (a! - 1 + frames.length) % frames.length);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [active]);

    // Lock page scroll while the lightbox is open
    useEffect(() => {
        document.body.style.overflow = active !== null ? "hidden" : "";
        return () => {
        document.body.style.overflow = "";
        };
    }, [active]);

    // Desktop, motion allowed: pin the stage and scroll the track sideways.
    // Mobile and reduced-motion users keep the native horizontal row.
    useEffect(() => {
        const stage = stageRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!stage || !viewport || !track) return;

        const mm = gsap.matchMedia();

        mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
            viewport.style.overflowX = "hidden";

            const getDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

            const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
                trigger: stage,
                start: "top top",
                end: () => `+=${getDistance()}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
            },
            });

            track.querySelectorAll<HTMLElement>("[data-frame]").forEach((el) => {
            const photo = el.querySelector<HTMLElement>("[data-photo]");
            const img = el.querySelector<HTMLElement>("[data-img]");
            if (!photo || !img) return;

            // Per frame, as it crosses the screen:
            // fade in, grow to full size and turn to colour at centre, then ease back to grey
            gsap
                .timeline({
                scrollTrigger: {
                    trigger: el,
                    containerAnimation: tween,
                    start: "left 95%",
                    end: "right 5%",
                    scrub: true,
                },
                })
                .fromTo(el, { opacity: 0.2 }, { opacity: 1, ease: "none", duration: 0.5 })
                .fromTo(photo, { scale: 0.95 }, { scale: 1, ease: "none", duration: 0.5 }, 0)
                .fromTo(
                img,
                { filter: "grayscale(1)" },
                { filter: "grayscale(0)", ease: "none", duration: 0.5 },
                0
                )
                .to(photo, { scale: 0.95, ease: "none", duration: 0.5 })
                .to(img, { filter: "grayscale(1)", ease: "none", duration: 0.5 });
            });

            return () => {
            viewport.style.overflowX = "";
            };
        }
        );

        return () => mm.revert();
    }, []);

    return (
        <>
        <div ref={stageRef} className="md:h-screen md:flex md:items-center">
            <div
            ref={viewportRef}
            className="w-full overflow-x-auto snap-x snap-mandatory md:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
            <div
                ref={trackRef}
                className="flex w-max items-center gap-5 md:gap-10 px-[6vw] py-6"
            >
                {frames.map((frame, i) => (
                <figure
                    key={frame.src}
                    data-frame
                    className={`snap-start shrink-0 flex flex-col h-[66svh] md:h-[62vh] ${widths[frame.size]}`}
                >
                    <button
                    data-photo
                    onClick={() => setActive(i)}
                    aria-label={`View look ${i + 1}`}
                    className="relative flex-1 min-h-0 w-full overflow-hidden bg-charcoal cursor-zoom-in"
                    >
                    <Image
                        data-img
                        src={frame.src}
                        alt={`SAINT lookbook ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 80vw, 40vw"
                        className="object-cover grayscale transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                    </button>
                    <figcaption className="mt-3 flex justify-between text-[10px] tracking-[0.25em] uppercase text-ivory-dim">
                    <span>Look {String(i + 1).padStart(2, "0")}</span>
                    <span>{frame.credit ?? "Worn By SAINT"}</span>
                    </figcaption>
                </figure>
                ))}
            </div>
            </div>
        </div>

                {active !== null &&
            createPortal(
            <div
                className="fixed inset-0 z-[100] bg-obsidian/95 flex items-center justify-center px-[6vw] animate-fade-in touch-none"
                onClick={() => setActive(null)}
            >
                <button
                onClick={(e) => {
                    e.stopPropagation();
                    setActive(null);
                }}
                aria-label="Close"
                className="absolute top-6 right-[6vw] z-10 p-2 text-ivory cursor-pointer"
                >
                <X className="w-7 h-7" />
                </button>

                <button
                onClick={(e) => {
                    e.stopPropagation();
                    setActive((active - 1 + frames.length) % frames.length);
                }}
                aria-label="Previous photo"
                className="absolute left-2 md:left-10 z-10 p-2 text-ivory cursor-pointer"
                >
                <ChevronLeft className="w-8 h-8" />
                </button>

                <div
                key={active}
                className="relative w-full max-w-2xl h-[70dvh] mt-12 animate-lightbox"
                onClick={(e) => e.stopPropagation()}
                >
                <Image
                    src={frames[active].src}
                    alt={`SAINT lookbook ${active + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-contain"
                />
                </div>

                <button
                onClick={(e) => {
                    e.stopPropagation();
                    setActive((active + 1) % frames.length);
                }}
                aria-label="Next photo"
                className="absolute right-2 md:right-10 z-10 p-2 text-ivory cursor-pointer"
                >
                <ChevronRight className="w-8 h-8" />
                </button>
            </div>,
            document.body
            )}
        </>
    );
}