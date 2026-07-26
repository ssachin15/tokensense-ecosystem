import { useState } from "react";
import { MessageSquare, Search, FileText, Sparkles, BookOpen, Loader2, AlertCircle } from "lucide-react";

export default function QueryInterface({ document }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleQuery = async () => {
    if (!question.trim()) {
      setError("Please enter a question");
      return;
    }

    if (!document) {
      setError("Please select a document first");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://localhost:5002/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "test-user",
          documentId: document._id,
          question: question,
          topK: 3,
        }),
      });

      if (!response.ok) throw new Error("Query failed");

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!document) {
    return (
      <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 shadow-xl">
        <div className="p-3 bg-slate-950 border border-slate-800 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-slate-500">
          <MessageSquare className="w-6 h-6" />
        </div>
        <h3 className="text-white font-bold text-lg mb-1">Query Interface</h3>
        <p className="text-slate-400 text-xs sm:text-sm">
          Select a document from your list to start asking questions.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-slate-100">
      <div className="flex items-center gap-2.5 mb-2 pb-3 border-b border-slate-800">
        <MessageSquare className="w-5 h-5 text-brand-400" />
        <h2 className="text-xl font-bold text-white tracking-tight">Query Document</h2>
      </div>

      <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5 bg-slate-950 border border-slate-800/80 px-3 py-2 rounded-lg">
        <FileText className="w-3.5 h-3.5 text-brand-400 shrink-0" />
        <span>Querying:</span>
        <span className="font-semibold text-white truncate max-w-[200px]">
          {document.filename}
        </span>
      </p>

      <div className="mb-4">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about the content of this document..."
          className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-sm resize-none transition"
          rows="3"
        />
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-950/50 border border-red-800/60 rounded-xl text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={handleQuery}
        disabled={loading || !question.trim()}
        className="w-full bg-brand-600 hover:bg-brand-500 active:bg-brand-700 disabled:bg-slate-800 disabled:text-slate-500 text-white py-2.5 px-4 rounded-xl font-medium shadow-lg shadow-brand-600/20 transition flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            <span>Searching & Generating Answer...</span>
          </>
        ) : (
          <>
            <Search className="w-4 h-4" />
            <span>Ask Question</span>
          </>
        )}
      </button>

      {result && (
        <div className="mt-6 space-y-4 pt-4 border-t border-slate-800">
          {/* Answer Section */}
          <div className="bg-brand-950/40 border border-brand-800/60 p-4 rounded-xl text-slate-100">
            <div className="flex items-center gap-2 text-brand-300 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>AI Generated Answer</span>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
              {result.answer}
            </p>
          </div>

          {/* Sources Section */}
          {result.sources && result.sources.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-slate-300 font-semibold text-xs uppercase tracking-wider mb-3">
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                <span>Retrieved Source Chunks</span>
              </div>

              <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                {result.sources.map((source, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-900 border border-slate-800/90 rounded-lg text-xs"
                  >
                    <div className="flex items-center justify-between text-slate-400 mb-2 pb-1.5 border-b border-slate-800">
                      <span className="font-semibold text-slate-300">
                        Chunk #{source.chunkIndex ?? idx + 1}
                      </span>
                      {source.similarity !== undefined && (
                        <span className="font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                          similarity: {typeof source.similarity === "number" ? source.similarity.toFixed(4) : source.similarity}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-300 leading-relaxed font-mono bg-slate-950/70 p-2.5 rounded border border-slate-800/50">
                      {source.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}