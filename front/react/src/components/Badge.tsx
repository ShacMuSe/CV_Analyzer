export default function Badge({
    text,
    type,
}: {
    text: string;
    type: "good" | "bad" | "neutral";
}) {
    const colors = {
        good: "bg-green-500/20 text-green-400",
        bad: "bg-red-500/20 text-red-400",
        neutral: "bg-slate-700 text-slate-300",
    };

    return (
        <span className={`px-3 py-1 rounded-full text-sm ${colors[type]}`}>
            {text}
        </span>
    );
}