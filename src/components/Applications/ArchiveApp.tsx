"use client";

import React, { useState } from "react";
import { Folder, FileText, Download, Eye } from "lucide-react";
import { Keycap } from "../ui/Keycap";
import { useOSStore } from "../../store/useOSStore";

const directories = [
  {
    id: "resume",
    name: "RESUME",
    files: [
      { id: "r1", name: "Kushagra_Maheshwari_FullStack.pdf", path: "/documents/Kushagra_Maheshwari_FullStack.pdf", size: "26.9 KB", date: "2026-06-09" },
      { id: "r2", name: "Resume-Kushagra Maheshwari AI.pdf", path: "/documents/Resume-Kushagra Maheshwari AI.pdf", size: "90.2 KB", date: "2026-06-09" },
      { id: "r3", name: "Kushagra_Maheshwari_DVA_Resume.pdf", path: "/documents/Kushagra_Maheshwari_DVA_Resume.pdf", size: "43.2 KB", date: "2026-06-09" }
    ]
  },
  {
    id: "case-studies",
    name: "CASE_STUDIES",
    files: []
  },
  {
    id: "certs",
    name: "CERTIFICATIONS",
    files: [
      { 
        id: "f7", 
        name: "Hubspot Digital Marketing.png", 
        path: "/documents/Hubspot Digital Marketing.png", 
        size: "127.0 KB", 
        date: "2026-07-02" 
      },
      { 
        id: "f4", 
        name: "Foundations of Prompt Engineering - AWS.pdf", 
        path: "/documents/Foundations of Prompt Engineering - AWS.pdf", 
        size: "91.3 KB", 
        date: "2026-06-08" 
      },
      { 
        id: "f5", 
        name: "Data Analytics Job Simulation - Deloitte.pdf", 
        path: "/documents/Data Analytics Job Simulation - Deloitte.pdf", 
        size: "121.2 KB", 
        date: "2026-06-08" 
      },
      { 
        id: "f6", 
        name: "CertificateOfCompletion_What Is Generative AI.pdf", 
        path: "/documents/CertificateOfCompletion_What Is Generative AI.pdf", 
        size: "62.8 KB", 
        date: "2026-06-08" 
      }
    ]
  }
];

const ArchiveApp = () => {
  const [activeDir, setActiveDir] = useState(directories[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // OS store integration
  const openApp = useOSStore((state) => state.openApp);
  const focusApp = useOSStore((state) => state.focusApp);
  const setPreviewFilePath = useOSStore((state) => state.setPreviewFilePath);

  const activeFiles = directories.find(d => d.id === activeDir)?.files || [];

  return (
    <div className="flex flex-col sm:flex-row h-full w-full bg-[#0a0a0c] text-gray-300 font-mono relative">
      {/* Sidebar */}
      <div className="w-full sm:w-1/3 border-b sm:border-b-0 sm:border-r border-[#1c1c1e] bg-[#121214] p-3 sm:p-4 shadow-[var(--shadow-inner-bevel)] shrink-0">
        <h2 className="text-[8px] sm:text-[10px] text-gray-500 mb-1.5 sm:mb-4 tracking-widest">ARCHIVE_INDEX</h2>
        <div className="flex sm:flex-col gap-1.5 sm:gap-0 sm:space-y-2 overflow-x-auto sm:overflow-x-visible no-scrollbar">
          {directories.map(dir => (
            <button
              key={dir.id}
              onClick={() => setActiveDir(dir.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded text-[10px] sm:text-xs transition-colors shrink-0 ${activeDir === dir.id ? 'bg-[#2a2a2c] text-white shadow-[var(--shadow-button-pressed)]' : 'hover:bg-[#1a1a1c] text-gray-400'}`}
            >
              <Folder size={12} className={activeDir === dir.id ? 'text-[#00e5ff]' : 'text-gray-500'} />
              {dir.name}
            </button>
          ))}
        </div>
      </div>

      {/* File List */}
      <div className="flex-1 p-3 sm:p-4 bg-texture-grain relative overflow-auto">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        
        <div className="flex justify-between items-end border-b border-[#2c2c2e] pb-2 mb-4 relative z-10">
          <h3 className="text-sm sm:text-lg text-white tracking-tight flex items-center gap-2">
            /{directories.find(d => d.id === activeDir)?.name.toLowerCase()}
          </h3>
          <span className="text-[8px] sm:text-[10px] text-gray-500">{activeFiles.length} FILES FOUND</span>
        </div>

        {activeDir === "case-studies" ? (
          <div className="flex flex-col items-center justify-center h-[70%] text-gray-500 font-mono select-none relative z-10">
            <span className="text-sm tracking-[0.2em] uppercase animate-pulse text-[#ff6b00] font-bold" style={{ textShadow: "0 0 8px rgba(255, 107, 0, 0.4)" }}>
              COMING SOON
            </span>
            <span className="text-[9px] text-gray-600 mt-2 tracking-wider">
              CASE STUDIES INDEX IS BEING COMPILED
            </span>
          </div>
        ) : (
          <div className="space-y-2 relative z-10">
            {activeFiles.map(file => (
              <div 
                key={file.id} 
                onMouseEnter={() => setHoveredId(file.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="flex items-center justify-between p-3 bg-[#121214] border border-[#2c2c2e] rounded shadow-[var(--shadow-panel)] hover:bg-[#1a1a1c] transition-colors gap-2"
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <FileText size={16} className="text-[#ff6b00] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm text-white select-text truncate" title={file.name}>{file.name}</div>
                    <div className="text-[8px] sm:text-[10px] text-gray-500 mt-1 flex gap-2 sm:gap-3 select-none">
                      <span>SIZE: {file.size}</span>
                      <span className="hidden sm:inline">MODIFIED: {file.date}</span>
                    </div>
                  </div>
                </div>
                <div className={`flex gap-2 sm:gap-4 transition-opacity duration-150 shrink-0 ${
                  isMobile || hoveredId === file.id ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}>
                  <Keycap 
                    variant="default" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewFilePath(file.path);
                      openApp('previewer');
                      focusApp('previewer');
                    }}
                    title="Preview Document"
                  >
                    <Eye size={12} className="text-gray-300" />
                  </Keycap>
                  <Keycap 
                    variant="default" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      const link = document.createElement("a");
                      link.href = file.path;
                      link.download = file.name;
                      link.click();
                    }}
                    title="Download Document"
                  >
                    <Download size={12} className="text-[#00ff66]" />
                  </Keycap>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArchiveApp;
