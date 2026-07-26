import { useState } from "react";
import DocumentUpload from "./components/DocumentUpload";
import DocumentList from "./components/DocumentList";
import QueryInterface from "./components/QueryInterface";
import { FileText, Cpu, ShieldCheck } from "lucide-react";

export default function App() {
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = (data) => {
    setSelectedDocument({
      _id: data.documentId,
      filename: data.filename,
      totalChunks: data.totalChunks,
      uploadedAt: new Date(),
    });
    setRefreshKey((prev) => prev + 1);
  };

  const handleSelectDocument = (doc) => {
    setSelectedDocument(doc);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-500 selection:text-white pb-12">
      {/* Header Bar */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-600/20 border border-brand-500/30 rounded-xl text-brand-400">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Doc Processor
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-950 border border-brand-700/60 text-brand-300">
                  RAG System
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Vector Search & AI Document Intelligence
              </p>
            </div>
          </div>

          {selectedDocument && (
            <div className="hidden sm:flex items-center gap-2 text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <span className="text-slate-400">Active Document:</span>
              <span className="font-semibold text-brand-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                {selectedDocument.filename}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl mb-3">
            Intelligent Document Search
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Upload PDF documents, slice them into semantic embeddings, and ask questions with precise source grounding.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Upload Section */}
          <div className="lg:col-span-4">
            <DocumentUpload onUploadSuccess={handleUploadSuccess} />
          </div>

          {/* Document List Section */}
          <div className="lg:col-span-4">
            <DocumentList
              key={refreshKey}
              onSelectDocument={handleSelectDocument}
              selectedDocumentId={selectedDocument?._id}
            />
          </div>

          {/* Query Interface Section */}
          <div className="lg:col-span-4">
            <QueryInterface document={selectedDocument} />
          </div>
        </div>

        {/* Global Footer Banner for Active Selection */}
        {selectedDocument && (
          <div className="mt-8 max-w-xl mx-auto p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl shadow-lg flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Ready for queries:</span>
              <span className="font-semibold text-white truncate max-w-[200px] sm:max-w-xs">
                {selectedDocument.filename}
              </span>
            </div>
            <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
              {selectedDocument.totalChunks ?? 0} Chunks
            </span>
          </div>
        )}
      </main>
    </div>
  );
}