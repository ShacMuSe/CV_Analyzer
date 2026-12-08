import { useState } from "react";

interface Props {
    onSubmit: (file: File, jobDescription: string) => void;
    loading: boolean;
}

function UploadForm({ onSubmit, loading }: Props) {
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!file) {
            alert("Please select a PDF.");
            return;
        }

        onSubmit(file, jobDescription);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>CV Analyzer</h2>

            <input
                type="file"
                accept=".pdf"
                onChange={(e) =>
                    setFile(e.target.files?.[0] || null)
                }
            />

            <br />
            <br />

            <textarea
                rows={10}
                placeholder="Paste job description..."
                value={jobDescription}
                onChange={(e) =>
                    setJobDescription(e.target.value)
                }
            />

            <br />
            <br />

            <button type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Analyze CV"}
            </button>
        </form>
    );
}

export default UploadForm;