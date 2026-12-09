    "use client";
    import { useEffect, useRef } from "react";

    export default function HaloCursor() {
    const outer = useRef<HTMLDivElement>(null);
    const inner = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const el = outer.current;
        const halo = inner.current;
        if (!fine || calm || !el || !halo) return;

        let x = 0, y = 0, tx = 0, ty = 0, raf = 0, seen = false;

        const tick = () => {
        x += (tx - x) * 0.2;
        y += (ty - y) * 0.2;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
        };

        const onMove = (e: MouseEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!seen) {
            x = tx;
            y = ty;
            seen = true;
        }
        el.style.opacity = "1";
        const over = (e.target as Element | null)?.closest(
            "a, button, input, textarea, select, label, [role='button']"
        );
        halo.style.transform = over ? "scale(1.7)" : "scale(1)";
        if (!raf) raf = requestAnimationFrame(tick);
        };
        const onLeave = () => {
        el.style.opacity = "0";
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onLeave);
        return () => {
        window.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
        if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div
        ref={outer}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-90 opacity-0 transition-opacity duration-300"
        >
        <div
            ref={inner}
            className="-ml-4 -mt-[7px] h-3.5 w-8 rounded-[50%] border border-ivory/70 shadow-[0_0_8px_rgba(242,237,228,0.35)] transition-transform duration-200"
        />
        </div>
    );
}