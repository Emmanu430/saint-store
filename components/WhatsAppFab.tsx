    "use client";
    import { usePathname } from "next/navigation";
    import { FaWhatsapp } from "react-icons/fa6";

    const NUMBER = "2348101719250"; // no + or leading 0
    const URL = `https://wa.me/${NUMBER}?text=${encodeURIComponent("Hi SAINT, I have a question.")}`;
    const HIDDEN_ON = ["/login", "/forgot-password", "/reset-password"];

    export default function WhatsAppFab() {
    const pathname = usePathname();
    if (HIDDEN_ON.includes(pathname)) return null;

    return (
        <a
        href={URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SAINT on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 animate-fade-in"
        >
        <span className="hidden md:block translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 bg-charcoal border border-ivory/15 px-3 py-1.5 text-[11px] tracking-widest uppercase">
            Chat with us
        </span>
        <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-burgundy-bright text-ivory shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110 active:scale-95">
            <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-burgundy-bright/40 animate-ping [animation-duration:2.8s] motion-reduce:animate-none"
            />
            <FaWhatsapp className="relative h-6 w-6" />
        </span>
        </a>
    );
}