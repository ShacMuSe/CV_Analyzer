import { useState } from "react";
import UploadBox from "../components/UploadBox";
import ScoreCircle from "../components/ScoreCircle";
import Badge from "../components/Badge";
import { analyzeCV } from "../services/api";
import type { AnalysisResponse } from "../types/analysis";

export default function Home() {
    const [file, setFile] = useState<File | null>(null);
    const [job, setJob] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResponse | null>(null);

    const handleAnalyze = async () => {
        if (!file || !job) return;

        setLoading(true);
        try {
            const data = await analyzeCV(file, job);
            setResult(data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* HEADER */}
            <header className="h-32 bg-zinc-900 border-b border-zinc-800 flex items-center justify-center relative">
                <h1 className="text-5xl font-bold text-emerald-400">
                    AI CV Analyzer
                </h1>
            </header>

            {/* MAIN */}
            <div className="grid lg:grid-cols-2 gap-10 p-10">
                <div className="space-y-6">
                    <div className="bg-zinc-900 rounded-3xl p-8 shadow-2xl">
                        <h2 className="text-center text-4xl font-bold text-emerald-400 mb-8">
                            Upload CV
                        </h2>

                        <UploadBox file={file} setFile={setFile} />

                        <div className="mt-6">
                            <textarea
                                value={job}
                                onChange={(e) => setJob(e.target.value)}
                                placeholder="Paste Job Description..."
                                className="w-full h-40 bg-zinc-800 rounded-xl p-4 border border-zinc-700"
                            />
                        </div>

                        <button
                            onClick={handleAnalyze}
                            disabled={!file || !job || loading}
                            className="w-full mt-6 py-4 rounded-xl bg-emerald-500 text-black font-bold hover:opacity-90"
                        >
                            {loading ? "Analyzing..." : "Analyze CV"}
                        </button>

                        {result && (
                            <p className="text-center mt-5 text-emerald-400 italic">
                                Analysis Complete!
                            </p>
                        )}
                    </div>

                    {/* CV PREVIEW */}
                    {file && (
                        <div className="bg-white rounded-2xl overflow-hidden border-2 border-emerald-400">
                            <iframe
                                src={URL.createObjectURL(file)}
                                className="w-full h-[500px]"
                            />
                        </div>
                    )}
                </div>
                <div className="bg-zinc-900 rounded-3xl p-8 shadow-2xl">
                    <h2 className="text-center text-4xl font-bold text-emerald-400 mb-8">
                        Scan Report
                    </h2>

                    {result && (
                        <>
                            <div className="flex justify-center">
                                <ScoreCircle score={result.match_score} />
                            </div>

                            <p className="text-center text-yellow-400 text-2xl mt-6">
                                {result.match_score >= 80
                                    ? "Excellent Match"
                                    : result.match_score >= 60
                                        ? "Good CV with several areas for improvement"
                                        : "Needs Significant Improvement"}
                            </p>

                            <div className="mt-10">
                                <h3 className="text-3xl font-bold text-emerald-400 mb-4">
                                    Detailed Analysis
                                </h3>

                                <div className="h-[1px] bg-emerald-500 mb-6" />

                                <p className="text-zinc-300 leading-8">
                                    {result.feedback?.match_summary}
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 mt-10">
                                <div className="bg-zinc-800 p-5 rounded-xl">
                                    <h4 className="text-green-400 font-bold mb-3">
                                        Strong Skills
                                    </h4>

                                    <div className="flex flex-wrap gap-2">
                                        {result.strong_skills.map((skill) => (
                                            <Badge
                                                key={skill}
                                                text={skill}
                                                type="good"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-zinc-800 p-5 rounded-xl">
                                    <h4 className="text-red-400 font-bold mb-3">
                                        Missing Skills
                                    </h4>

                                    <div className="flex flex-wrap gap-2">
                                        {result.missing_skills.map((skill) => (
                                            <Badge
                                                key={skill}
                                                text={skill}
                                                type="bad"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-zinc-800 p-5 rounded-xl mt-6">
                                <h4 className="text-emerald-400 font-bold mb-4">
                                    Improvement Suggestions
                                </h4>

                                <ul className="space-y-3">
                                    {result.feedback?.improvement_suggestions.map(
                                        (suggestion) => (
                                            <li key={suggestion}>
                                                💡 {suggestion}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        </>
                    )}
                </div></div></div>
    );
}