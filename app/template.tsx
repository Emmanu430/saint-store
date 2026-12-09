export default function Template({ children }: { children: React.ReactNode }) {
    return <div className="animate-page-glitch overflow-x-clip">{children}</div>;
}