"use client";

import React, { useState, useEffect } from "react";
import { useOSStore } from "../../store/useOSStore";
import { FileText } from "lucide-react";

const PreviewerApp = () => {
  const previewFilePath = useOSStore((state) => state.previewFilePath);
  const [mdContent, setMdContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (previewFilePath && previewFilePath.endsWith(".md")) {
      setLoading(true);
      setError("");
      fetch(previewFilePath)
        .then((res) => {
          if (!res.ok) throw new Error("Document not found");
          return res.text();
        })
        .then((text) => {
          setMdContent(text);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message || "Failed to load document content.");
          setLoading(false);
        });
    } else {
      setMdContent("");
      setError("");
      setLoading(false);
    }
  }, [previewFilePath]);

  if (!previewFilePath) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full bg-[#0a0a0c] font-mono text-[#444] select-none gap-2">
        <FileText size={48} className="animate-pulse" />
        <span className="text-xs uppercase tracking-widest">NO_DOCUMENT_LOADED</span>
      </div>
    );
  }

  const isMarkdown = previewFilePath.endsWith(".md");
  const isImage = /\.(png|jpe?g|gif|webp|svg|bmp)$/i.test(previewFilePath);

  return (
    <div className="h-full w-full bg-[#0a0a0c] overflow-hidden flex flex-col relative select-text font-mono text-gray-300">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
      
      {loading && (
        <div className="flex-1 flex items-center justify-center bg-[#0a0a0c] text-xs uppercase tracking-widest text-gray-500">
          Fetching document assets...
        </div>
      )}

      {error && (
        <div className="flex-1 flex items-center justify-center bg-[#0a0a0c] text-xs text-red-500 uppercase tracking-widest p-4 text-center">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="flex-1 w-full h-full relative overflow-hidden">
          {isMarkdown ? (
            <div className="w-full h-full overflow-auto p-6 text-xs text-gray-300 whitespace-pre-wrap leading-relaxed select-text bg-[#0a0a0c]">
              {mdContent}
            </div>
          ) : isImage ? (
            <div className="w-full h-full overflow-auto flex items-center justify-center p-4 sm:p-6 bg-[#0a0a0c]">
              <img
                src={previewFilePath}
                alt="Document Preview"
                className="max-w-full max-h-full object-contain rounded border border-[#2c2c2e] shadow-2xl transition-transform hover:scale-[1.01] duration-300"
              />
            </div>
          ) : (
            <iframe
              src={previewFilePath}
              className="w-full h-full border-0 bg-white"
              title="Document Preview Viewer"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PreviewerApp;
