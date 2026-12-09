    export default function Wordmark({ className = "" }: { className?: string }) {
    return (
        <span
        className={`relative inline-block w-fit font-display leading-none hover:animate-glitch ${className}`}
        >
        <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 -top-[0.22em] h-[0.2em] w-[0.5em] -translate-x-1/2 rounded-[50%] border-[0.05em] border-ivory/80 shadow-[0_0_6px_rgba(242,237,228,0.45)] animate-halo"
        />
        SAINT
        </span>
    );
}