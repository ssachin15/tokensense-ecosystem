import { useEffect, useState } from "react";
import { FolderOpen, RefreshCw, FileText, Layers, Calendar, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

export default function DocumentList({ onSelectDocument, selectedDocumentId }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "http://localhost:5002/api/documents/test-user"
      );

      if (!response.ok) throw new Error("Failed to fetch documents");

      const data = await response.json();
      setDocuments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (doc) => {
    onSelectDocument(doc);
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-slate-100">
      <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <FolderOpen className="w-5 h-5 text-brand-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Your Documents</h2>
        </div>
        <button
          onClick={fetchDocuments}
          disabled={loading}
          className="text-xs bg-slate-800 hover:bg-slate-700 active:bg-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg font-medium transition border border-slate-700/80 flex items-center gap-1.5 disabled:opacity-50"
          title="Refresh list"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center gap-2 py-8 text-slate-400 text-sm">
          <Loader2 className="w-4 h-4 animate-spin text-brand-400" />
          <span>Loading documents...</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-950/50 border border-red-800/60 rounded-xl text-red-300 text-xs flex items-center gap-2 mb-4">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {!loading && documents.length === 0 && !error && (
        <div className="text-center py-10 px-4 bg-slate-950/50 border border-dashed border-slate-800 rounded-xl">
          <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-300 text-sm font-medium">No documents uploaded yet</p>
          <p className="text-slate-500 text-xs mt-1">Upload a PDF to get started with Q&A</p>
        </div>
      )}

      <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
        {documents.map((doc) => {
          const isSelected = selectedDocumentId === doc._id;
          return (
            <button
              key={doc._id}
              onClick={() => handleSelect(doc)}
              className={`w-full p-4 text-left rounded-xl border transition-all duration-200 group relative ${
                isSelected
                  ? "border-brand-500/80 bg-brand-950/30 text-white shadow-lg shadow-brand-500/10 ring-1 ring-brand-500/50"
                  : "border-slate-800/90 bg-slate-950/60 hover:bg-slate-800/60 hover:border-slate-700 text-slate-200"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <FileText className={`w-4 h-4 shrink-0 ${isSelected ? "text-brand-400" : "text-slate-400 group-hover:text-slate-300"}`} />
                    <p className={`font-semibold text-sm truncate ${isSelected ? "text-brand-300" : "text-slate-100 group-hover:text-white"}`}>
                      {doc.filename}
                    </p>
                  </div>

                  <div className="mt-2.5 flex items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-300 font-mono">
                      <Layers className="w-3 h-3 text-slate-400" />
                      {doc.totalChunks} chunks
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      {new Date(doc.uploadedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}