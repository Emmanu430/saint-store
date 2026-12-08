    import { MessageCircle, Landmark, Ruler } from "lucide-react";

    const items = [
    { icon: MessageCircle, title: "Order on WhatsApp", text: "Confirm every order directly with SAINT" },
    { icon: Landmark, title: "Pay by transfer", text: "Send your receipt and we confirm" },
    { icon: Ruler, title: "Sizes S to XL", text: "Choose color and size on each piece" },
    // add a Truck item here once the founder confirms delivery areas and timing
    ];

    export default function InfoStrip() {
    return (
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 border border-ivory/10 divide-y sm:divide-y-0 sm:divide-x divide-ivory/10">
        {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3 px-4 py-3.5">
            <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-bright" />
            <div>
                <p className="text-[11px] tracking-widest uppercase">{title}</p>
                <p className="mt-0.5 text-xs text-ivory-dim">{text}</p>
            </div>
            </div>
        ))}
        </div>
    );
}