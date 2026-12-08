interface Props {
    score: number;
}

function ScoreCard({ score }: Props) {
    return (
        <div>
            <h2>Match Score</h2>

            <h1>{score.toFixed(2)}%</h1>
        </div>
    );
}

export default ScoreCard;