    import Link from "next/link";
    import { ArrowLeft } from "lucide-react";

    export default function BackLink() {
    return (
        <Link
        href="/"
        className="group mb-10 inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-ivory-dim transition-colors hover:text-ivory"
        >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        Back home
        </Link>
    );
}