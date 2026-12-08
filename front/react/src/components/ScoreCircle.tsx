import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function ScoreCircle({ score }: { score: number }) {
    let color = "#EF4444"; // red

    if (score >= 80) color = "#22C55E"; // green
    else if (score >= 60) color = "#F59E0B"; // orange

    return (
        <div className="w-60 h-60">
            <CircularProgressbar
                value={score}
                text={`${Math.round(score)}`}
                strokeWidth={8}
                styles={buildStyles({
                    textColor: "#ffffff",
                    textSize: "18px",
                    pathColor:
                        score >= 80
                            ? "#00ff88"
                            : score >= 60
                                ? "#facc15"
                                : "#ef4444",
                    trailColor: "#2a2a2a",
                })}
            />
        </div>
    );
}