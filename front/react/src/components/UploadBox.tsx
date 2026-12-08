import { useDropzone } from "react-dropzone";

interface Props {
    file: File | null;
    setFile: (file: File | null) => void;
}

export default function UploadBox({ file, setFile }: Props) {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: { "application/pdf": [] },
        onDrop: (files) => setFile(files?.[0] ?? null),
    });

    return (
        <div
            {...getRootProps()}
            className="bg-slate-800 border border-slate-700 p-6 rounded-xl cursor-pointer hover:border-blue-500 transition"
        >
            <input {...getInputProps()} />

            {file ? (
                <p>📄 {file.name}</p>
            ) : isDragActive ? (
                <p>Drop the CV here...</p>
            ) : (
                <p>Drag & drop CV (PDF) or click</p>
            )}
        </div>
    );
}