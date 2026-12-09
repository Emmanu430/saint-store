    "use client";
    import { usePathname } from "next/navigation";
    import { Mail } from "lucide-react";
    import { FaTiktok, FaWhatsapp } from "react-icons/fa6";
    import Stars from "@/components/Stars";
    import Wordmark from "@/components/Wordmark";
    import { RADIO } from "@/lib/radio";
    import SubscribeForm from "@/components/SubscribeForm";

    const iconLink = "inline-flex items-center gap-2 hover:text-ivory transition-colors";

    export default function Footer() {
    const pathname = usePathname();
    if (pathname === "/login" || pathname === "/cart") return null;

    return (
        <footer className="relative isolate overflow-hidden border-t border-ivory/10 px-[6vw] py-10 text-ivory">
        <Stars count={34} seed={7} className="-z-10 fade-up" />

        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-5">
            <Wordmark className="mt-2 self-start text-xl" />
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-ivory-dim">
                <li>
                <a href="/manifesto" className={iconLink}>Manifesto</a>
                </li>

                {RADIO.playlistId && (
                    <li>
                        <a href="/radio" className={iconLink}>Radio</a>
                    </li>
                    )}
                <li>
                <a href="mailto:saxntcoulture@gmail.com" className={iconLink}>
                    <Mail className="h-4 w-4" /> Mail
                </a>
                </li>
                <li>
                <a
                    href="https://www.tiktok.com/@saxnt_coulture01"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconLink}
                >
                    <FaTiktok className="h-3.5 w-3.5" /> TikTok
                </a>
                </li>
                <li>
                <a
                    href="https://wa.me/2348101719250?text=Hi,+I+have+a+question+about+SAINT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconLink}
                >
                    <FaWhatsapp className="h-4 w-4" /> Contact
                </a>
                </li>
                <li>
                <a
                    href="https://wa.me/2348148096799?text=Hi,+I+have+a+question+about+SAINT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconLink}
                >
                    <FaWhatsapp className="h-4 w-4" /> Contact (Co-founder)
                </a>
                </li>
            </ul>
            </div>

            <SubscribeForm />
        </div>

        <div className="mt-10 border-t border-ivory/10 pt-6">
            <span className="text-xs tracking-widest text-gunmetal">
            EST. 2026 — THE MOTION NEVER ENDS
            </span>
        </div>
        </footer>
    );
}