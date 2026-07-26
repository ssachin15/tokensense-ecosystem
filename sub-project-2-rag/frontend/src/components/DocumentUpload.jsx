import { useState, useRef } from "react";
import { UploadCloud, FileText, AlertCircle, Loader2, X } from "lucide-react";

export default function DocumentUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
      setError(null);
    } else {
      setError("Please select or drop a valid PDF file");
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const clearSelectedFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file to upload");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("userId", "test-user");

      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Upload failed");
      }

      const data = await response.json();
      onUploadSuccess(data);
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-slate-100">
      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-800">
        <UploadCloud className="w-5 h-5 text-brand-400" />
        <h2 className="text-xl font-bold text-white tracking-tight">Upload PDF</h2>
      </div>

      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
          file
            ? "border-brand-500/80 bg-brand-950/20"
            : "border-slate-700/80 bg-slate-950/60 hover:border-slate-600 hover:bg-slate-900/80"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="p-3 bg-slate-800/80 border border-slate-700 rounded-full text-brand-400">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <p className="text-slate-200 font-medium text-sm">
              Click to select or drag and drop
            </p>
            <p className="text-slate-400 text-xs mt-1">PDF documents up to 20MB</p>
          </div>
        </div>

        {file && (
          <div className="mt-4 p-3 bg-slate-900 border border-brand-500/40 rounded-lg flex items-center justify-between gap-2 text-left">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-brand-400 shrink-0" />
              <span className="text-xs font-semibold text-white truncate">
                {file.name}
              </span>
            </div>
            <button
              onClick={clearSelectedFile}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded shrink-0 transition"
              title="Remove file"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-950/50 border border-red-800/60 rounded-xl text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="w-full mt-5 bg-brand-600 hover:bg-brand-500 active:bg-brand-700 disabled:bg-slate-800 disabled:text-slate-500 text-white py-2.5 px-4 rounded-xl font-medium shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            <span>Uploading & Processing...</span>
          </>
        ) : (
          <span>Upload Document</span>
        )}
      </button>
    </div>
  );
}