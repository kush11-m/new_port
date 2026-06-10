"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, Database, ChevronRight } from "lucide-react";
import { Keycap } from "../ui/Keycap";

import { projects } from "../../data/projects";
import { useOSStore } from "../../store/useOSStore";

// Color-coded style generator for project tag badges
const getTagStyle = (tag: string) => {
  const t = tag.toLowerCase();
  if (t === 'fullstack') {
    return {
      bg: 'bg-purple-950/40',
      text: 'text-purple-400 border-purple-500/30',
      border: 'shadow-[0_0_8px_rgba(168,85,247,0.15)]'
    };
  }
  if (t === 'ai' || t === 'llm') {
    return {
      bg: 'bg-red-950/40',
      text: 'text-red-400 border-red-500/30',
      border: 'shadow-[0_0_8px_rgba(239,68,68,0.15)]'
    };
  }
  if (t === 'frontend') {
    return {
      bg: 'bg-blue-950/40',
      text: 'text-blue-400 border-blue-500/30',
      border: 'shadow-[0_0_8px_rgba(59,130,246,0.15)]'
    };
  }
  if (t === 'automation' || t === 'api') {
    return {
      bg: 'bg-amber-950/40',
      text: 'text-amber-400 border-amber-500/30',
      border: 'shadow-[0_0_8px_rgba(245,158,11,0.15)]'
    };
  }
  if (t === 'creative' || t === 'interactive') {
    return {
      bg: 'bg-pink-950/40',
      text: 'text-pink-400 border-pink-500/30',
      border: 'shadow-[0_0_8px_rgba(236,72,153,0.15)]'
    };
  }
  // Default
  return {
    bg: 'bg-zinc-900/60',
    text: 'text-zinc-400 border-zinc-700/50',
    border: ''
  };
};

const MachineModule = ({ project }: { project: any }) => {
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { activeProjectId } = useOSStore();

  useEffect(() => {
    if (
      activeProjectId &&
      (activeProjectId.toLowerCase() === project.id.toLowerCase() ||
        activeProjectId.toLowerCase() === project.name.toLowerCase())
    ) {
      setExpanded(true);
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, [activeProjectId, project.id, project.name]);

  return (
    <div ref={containerRef} className="bg-[#121214] border border-[#2c2c2e] rounded-lg shadow-[var(--shadow-panel)] mb-4 overflow-hidden relative">
      {/* Module Header / Faceplate */}
      <div 
        className="p-3 bg-[#1a1a1c] border-b border-[#2c2c2e] cursor-pointer hover:bg-[#202022] transition-colors flex justify-between items-center"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#0a0a0c] rounded shadow-[var(--shadow-inner-bevel)] border border-[#222] flex items-center justify-center">
            <Database size={20} className="text-[#00e5ff]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-mono text-white text-base sm:text-lg tracking-tight leading-none">{project.name}</h3>
              {project.tags.map((tag: string) => {
                const style = getTagStyle(tag);
                return (
                  <span 
                    key={tag} 
                    className={`text-[7px] sm:text-[9px] font-mono px-1 sm:px-1.5 py-0.5 rounded border ${style.bg} ${style.text} ${style.border} uppercase font-bold tracking-wider select-none`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project.statusColor, boxShadow: `0 0 8px ${project.statusColor}` }} />
              <span className="text-[10px] font-mono text-gray-400">{project.status}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-2">
            {project.tech.map((t: string) => (
              <span key={t} className="text-[10px] font-mono px-2 py-1 bg-[#2a2a2c] text-gray-300 rounded border border-[#333]">
                {t}
              </span>
            ))}
          </div>
          <motion.div animate={{ rotate: expanded ? 90 : 0 }}>
            <ChevronRight size={20} className="text-gray-500" />
          </motion.div>
        </div>
      </div>

      {/* Expandable Engineering Report */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#0f0f11] bg-texture-grain"
          >
            <div className="p-4 border-t border-[#1a1a1c]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Specs Panel */}
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-mono text-[#00e5ff] mb-1 uppercase">System Description</div>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.desc}</p>
                  </div>
                  
                  <div>
                    <div className="text-[10px] font-mono text-[#00e5ff] mb-2 uppercase">Core Metrics</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {Object.entries(project.metrics).map(([k, v]) => (
                        <div key={k} className="bg-[#0a0a0c] p-2 rounded border border-[#1c1c1e] text-center shadow-[var(--shadow-inner-bevel)]">
                          <div className="text-[9px] font-mono text-gray-500 mb-1 tracking-tight truncate" title={k}>{k}</div>
                          <div className="text-[10px] font-mono text-white truncate" title={v as string}>{v as string}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Operations Console */}
                <div>
                  <div className="text-[10px] font-mono text-[#00e5ff] mb-2 uppercase">Operations Console</div>
                  <div className="bg-[#0a0a0c] border border-[#1c1c1e] rounded p-3 h-32 font-mono text-[10px] text-gray-400 overflow-hidden shadow-[var(--shadow-inner-bevel)] relative">
                    <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(0,255,102,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />
                    <p className="text-[#00ff66]">&gt; INIT_SEQUENCE_START</p>
                    <p>&gt; Loading asset bundles...</p>
                    <p>&gt; Validating memory allocation...</p>
                    <p>&gt; Binding context: OK</p>
                    <p className="animate-pulse">_</p>
                  </div>
                  <div className="flex gap-4 mt-4 w-full">
                    <Keycap 
                      variant="blue" 
                      size="auto" 
                      className="flex-1 w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.links.live && project.links.live !== "#") {
                          window.open(project.links.live, "_blank");
                        }
                      }}
                    >
                      INITIALIZE
                    </Keycap>
                    <Keycap 
                      variant="default" 
                      size="auto" 
                      className="flex-1 w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (project.links.repo && project.links.repo !== "#") {
                          window.open(project.links.repo, "_blank");
                        }
                      }}
                    >
                      VIEW_SOURCE
                    </Keycap>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProjectsLabApp = () => {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const filters = ["ALL", "FULLSTACK", "AI", "FRONTEND", "AUTOMATION", "CREATIVE"];

  const filteredProjects = projects.filter(p => {
    if (activeFilter === "ALL") return true;
    return p.tags.some(t => t.toUpperCase() === activeFilter);
  });

  return (
    <div className="p-2 h-full overflow-auto text-gray-300">
      <div className="mb-6 border-b border-[#2c2c2e] pb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Wrench className="text-[#00e5ff]" />
          PROJECTS_LAB
        </h2>
        <p className="text-xs font-mono text-gray-500 mt-1">MODULE DEPLOYMENT INTERFACE v1.2</p>
      </div>

      {/* Filter Selector Bar */}
      <div className="flex flex-wrap gap-2 mb-6 p-2 bg-[#0a0a0c] border border-[#1c1c1e] rounded shadow-[var(--shadow-inner-bevel)]">
        {filters.map(filter => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 font-mono text-xs rounded transition-all duration-200 border ${
                isActive 
                  ? "bg-[#00e5ff]/10 text-[#00e5ff] border-[#00e5ff]/30 shadow-[0_0_12px_rgba(0,229,255,0.2)]" 
                  : "bg-transparent text-gray-400 border-transparent hover:text-white hover:bg-[#1a1a1c]"
              }`}
            >
              {`[ ${filter} ]`}
            </button>
          );
        })}
      </div>

      {/* Animated Projects Grid */}
      <motion.div layout className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <MachineModule project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ProjectsLabApp;
