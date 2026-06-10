"use client";

import React, { useState, useRef, useEffect, FormEvent } from "react";
import { projects } from "../../data/projects";
import { useOSStore } from "../../store/useOSStore";

// Typing effect component for output
const TypingText = ({ text, delay = 0, onComplete }: { text: string | React.ReactNode, delay?: number, onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (typeof text !== "string") {
      setIsDone(true);
      onCompleteRef.current?.();
      return;
    }

    let i = 0;
    const speed = 10; // ms per char

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          setIsDone(true);
          onCompleteRef.current?.();
        }
      }, speed);
      
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  if (typeof text !== "string") {
    return <>{text}</>;
  }

  return (
    <span>
      {displayedText}
      {!isDone && <span className="inline-block w-[6px] h-[12px] bg-[#00ff66] ml-[1px] animate-pulse" />}
    </span>
  );
};

const defaultHistory = [
  { type: 'system' as const, text: 'KUSHAGRA.OS TERMINAL v3.0.0 (tty1)', id: 'init-1' },
  { type: 'system' as const, text: 'INTERACTIVE PORTFOLIO CONSOLE - ONLINE', id: 'init-2' },
  { type: 'system' as const, text: 'Type "help" for a list of available commands.', id: 'init-3' }
];

const commands: Record<string, string | React.ReactNode> = {
  about: "KUSHAGRA.OS // INDUSTRIAL SOFTWARE ENGINEER\nSpecializing in highly interactive, physical-feeling web interfaces.\nCurrent status: ONLINE.",
  skills: "React, Next.js, WebGL, Tailwind, GSAP, Framer Motion, TypeScript, Rust.",
  experience: "Senior Front-end Engineer (2023-Present)\nUX/UI Developer (2020-2023).",
  contact: "Email: init@kushagra.os\nGitHub: @kushagra\nLinkedIn: in/kushagra",
  help: "AVAILABLE COMMANDS:\n  about          - View profile summary\n  skills         - View technical skills\n  experience     - View work history\n  projects       - Fetch active projects from database\n  open [project] - Open and expand a project in Projects Lab\n  contact        - View contact information\n  clear          - Clear terminal output (keeps system header)",
  "sudo hire kushagra": "ACCESS GRANTED. Initializing offer protocols... Please contact init@kushagra.os to complete the transaction.",
  coffee: "Here is your virtual coffee: ☕\nWarning: Highly caffeinated. May cause excessive coding.",
  motivation: "\"The only way to do great work is to love what you do.\" - Steve Jobs"
};

const generateProjectsOutput = () => {
  let output = "FETCHING PROJECTS FROM SECURE DATABASE...\n\n";
  output += "ID                       | STATUS  | TAGS                             | NAME\n";
  output += "-----------------------------------------------------------------------------------------\n";
  projects.forEach(p => {
    const displayTags = p.tags.join(", ");
    output += `${p.id.padEnd(24)} | ${p.status.padEnd(7)} | ${displayTags.padEnd(32)} | ${p.name}\n`;
  });
  output += "\nType 'open [project_name_or_id]' to expand the module in Projects Lab.";
  return output;
};

const TerminalApp = () => {
  const { openApp, focusApp, setActiveProjectId } = useOSStore();
  const [history, setHistory] = useState<{ type: 'input' | 'output' | 'system', text: string | React.ReactNode, id: string }[]>(defaultHistory);
  
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTyping, setIsTyping] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, input, isTyping]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const cmd = input.trim();
    const cmdLower = cmd.toLowerCase();
    
    const newHistory = [...history, { type: 'input' as const, text: cmd, id: `in-${Date.now()}` }];
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    if (cmdLower === 'clear') {
      setHistory(defaultHistory);
      setInput("");
      return;
    }

    setIsTyping(true);

    const openMatch = cmdLower.match(/^open\s+(.+)$/);
    if (openMatch) {
      const targetProj = openMatch[1].trim();
      const foundProject = projects.find(p => p.id.toLowerCase() === targetProj.toLowerCase() || p.name.toLowerCase() === targetProj.toLowerCase());
      if (foundProject) {
        openApp('projects-lab');
        focusApp('projects-lab');
        setActiveProjectId(foundProject.id);
        newHistory.push({ type: 'output', text: `OPENING PROJECT MODULE: ${foundProject.name}...\nSUCCESS.`, id: `out-${Date.now()}` });
      } else {
        newHistory.push({ type: 'output', text: `Project not found: "${targetProj}". Type 'projects' to list available project IDs.`, id: `out-${Date.now()}` });
      }
    } else if (cmdLower === 'projects') {
      newHistory.push({ type: 'output', text: generateProjectsOutput(), id: `out-${Date.now()}` });
    } else if (commands[cmdLower]) {
      newHistory.push({ type: 'output', text: commands[cmdLower], id: `out-${Date.now()}` });
    } else {
      newHistory.push({ type: 'output', text: `Command not found: ${cmd}. Type "help" for available commands.`, id: `out-${Date.now()}` });
    }

    setHistory(newHistory);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isTyping) {
      e.preventDefault();
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[commandHistory.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const projectCmds = [
        ...projects.map(p => `open ${p.id.toLowerCase()}`),
        ...projects.map(p => `open ${p.name.toLowerCase()}`)
      ];
      const availableCmds = [
        'about', 'skills', 'experience', 'projects', 'contact', 'clear', 'help', 
        'coffee', 'motivation', 'sudo hire kushagra',
        ...projectCmds
      ];
      const match = availableCmds.find(c => c.startsWith(input.toLowerCase()));
      if (match) {
        setInput(match);
      }
    }
  };

  return (
    <div 
      className="flex flex-col h-full w-full bg-transparent font-mono text-xs sm:text-sm text-[#00ff66] relative cursor-text overflow-hidden"
      onClick={() => {
        const selection = window.getSelection();
        if (selection && selection.toString().length > 0) {
          return;
        }
        inputRef.current?.focus();
      }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        .terminal-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .terminal-scroll::-webkit-scrollbar-track {
          background: #0a0a0c;
        }
        .terminal-scroll::-webkit-scrollbar-thumb {
          background: #242426;
          border-radius: 4px;
          border: 1px solid #333;
        }
        .terminal-scroll::-webkit-scrollbar-thumb:hover {
          background: #00ff66;
          border-color: #00ff66;
          box-shadow: 0 0 8px rgba(0, 255, 102, 0.5);
        }
      `}} />

      {/* CRT Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-10 opacity-70" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,255,102,0.03)] z-10" />

      {/* Terminal Main Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto terminal-scroll p-4 relative z-20 pb-12"
      >
        <div className="space-y-3">
          {history.map((entry, i) => (
            <div key={entry.id} className="whitespace-pre-wrap leading-relaxed">
              {entry.type === 'input' && (
                <span className="text-gray-400 mr-2 select-none">KUSHAGRA_OS ~ $</span>
              )}
              {entry.type === 'system' && (
                <span className="text-[#00e5ff] font-bold opacity-80">{entry.text}</span>
              )}
              {entry.type === 'output' ? (
                <TypingText 
                  text={entry.text} 
                  onComplete={() => {
                    if (i === history.length - 1) setIsTyping(false);
                  }} 
                />
              ) : entry.type === 'input' ? (
                <span className="text-white">{entry.text}</span>
              ) : null}
            </div>
          ))}
          
          {/* Active Input Line */}
          {!isTyping && (
            <div className="flex items-center mt-2 group relative">
              <span className="text-gray-400 mr-2 select-none">KUSHAGRA_OS ~ $</span>
              <form onSubmit={handleCommand} className="flex-1 flex relative">
                {/* Visual Fake Input */}
                <div className="flex-1 flex items-center relative text-white whitespace-pre font-mono">
                  {input}
                  <span className="inline-block w-[8px] h-[14px] bg-[#00ff66] ml-[1px] animate-pulse shadow-[0_0_8px_#00ff66]" />
                </div>
                
                {/* Real hidden input to capture keyboard events properly */}
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="absolute inset-0 opacity-0 cursor-text w-full"
                  autoFocus
                  autoComplete="off"
                  spellCheck="false"
                  disabled={isTyping}
                />
              </form>
            </div>
          )}
          <div className="h-4" />
        </div>
      </div>

      {/* Hint Bar / Footer */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#121214] border-t border-[#1c1c1e] z-30 flex items-center justify-between px-2 sm:px-4 font-mono text-[8px] sm:text-[10px] text-gray-500 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 sm:gap-4 truncate mr-2">
          <span>[TAB] Autocomplete</span>
          <span>[↑/↓] History</span>
          <span>[ENTER] Execute</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-[#ff6b00]' : 'bg-[#00ff66]'} shadow-[0_0_8px_currentColor]`} />
          <span>{isTyping ? 'PROCESSING...' : 'READY'}</span>
        </div>
      </div>
    </div>
  );
};

export default TerminalApp;
