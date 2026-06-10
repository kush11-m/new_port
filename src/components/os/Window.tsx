"use client";

import React, { useRef } from "react";
import { Rnd } from "react-rnd";
import { useOSStore, AppID } from "@/store/useOSStore";
import { X, Minus } from "lucide-react";
import clsx from "clsx";
import { Keycap } from "../ui/Keycap";

interface WindowProps {
  id: AppID;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ id, children }) => {
  const windowState = useOSStore((state) => state.windows[id]);
  const activeApp = useOSStore((state) => state.activeApp);
  const closeApp = useOSStore((state) => state.closeApp);
  const minimizeApp = useOSStore((state) => state.minimizeApp);
  const focusApp = useOSStore((state) => state.focusApp);
  const updatePosition = useOSStore((state) => state.updateWindowPosition);
  const updateSize = useOSStore((state) => state.updateWindowSize);
  const rndRef = useRef<any>(null);

  const [mobileSize, setMobileSize] = React.useState({ 
    width: 0, 
    height: 0, 
    x: 0, 
    y: 0, 
    isMobile: false 
  });

  React.useEffect(() => {
    const handleResize = () => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const isMob = viewportWidth <= 1024;
      const isPhone = viewportWidth <= 640;
      const dockHeight = 85;
      const availableHeight = viewportHeight - dockHeight;
      
      let w = viewportWidth;
      let h = availableHeight;
      let x = 0;
      let y = 0;
      
      if (isMob) {
        if (id === 'terminal') {
          if (isPhone) {
            w = Math.min(viewportWidth * 0.92, 340);
            h = Math.min(availableHeight * 0.65, 320);
          } else {
            w = 480;
            h = 320;
          }
        } else if (id === 'archive') {
          if (isPhone) {
            w = Math.min(viewportWidth * 0.92, 360);
            h = Math.min(availableHeight * 0.7, 360);
          } else {
            w = 560;
            h = 380;
          }
        } else {
          // Other apps: control-center, projects-lab, previewer
          if (isPhone) {
            w = viewportWidth * 0.95;
            h = availableHeight * 0.85;
          } else {
            w = viewportWidth * 0.88;
            h = availableHeight * 0.82;
          }
        }
        
        // Center position
        x = (viewportWidth - w) / 2;
        y = (availableHeight - h) / 2;
      }
      
      setMobileSize({ 
        width: Math.round(w), 
        height: Math.round(h),
        x: Math.round(x),
        y: Math.round(y),
        isMobile: isMob
      });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [id]);

  if (!windowState.isOpen || windowState.isMinimized) return null;

  const isActive = activeApp === id;
  const { isMobile, width: mobileW, height: mobileH, x: mobileX, y: mobileY } = mobileSize;

  return (
    <Rnd
      ref={rndRef}
      size={isMobile ? { width: mobileW, height: mobileH } : { width: windowState.width, height: windowState.height }}
      position={isMobile ? { x: mobileX, y: mobileY } : { x: windowState.x, y: windowState.y }}
      disableDragging={isMobile}
      enableResizing={!isMobile}
      onDragStop={(e, d) => updatePosition(id, d.x, d.y)}
      onResizeStop={(e, direction, ref, delta, position) => {
        if (!isMobile) {
          updateSize(id, ref.style.width, ref.style.height);
          updatePosition(id, position.x, position.y);
        }
      }}
      onMouseDown={() => focusApp(id)}
      minWidth={isMobile ? 0 : 300}
      minHeight={isMobile ? 0 : 200}
      bounds="parent"
      className={clsx(
        "relative overflow-hidden pointer-events-auto rounded-xl border border-[#333]",
        "bg-panel shadow-[var(--shadow-panel)]",
        "transition-shadow duration-200",
        isActive ? "shadow-[0_20px_40px_rgba(0,0,0,0.8)]" : ""
      )}
      style={{ zIndex: windowState.zIndex }}
      dragHandleClassName="handle"
    >
      {/* Hardware Header Panel */}
      <div className="handle flex justify-between items-center h-12 px-4 bg-[#1c1c1e] border-b border-[#2c2c2e] cursor-grab active:cursor-grabbing shadow-[var(--shadow-inner-bevel)] select-none">
        
        {/* Left Side: Screw + Title */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-1.5 h-1.5 rounded-full bg-[#444] shadow-[inset_0_1px_1px_rgba(0,0,0,0.8)] shrink-0" />
          <span className="text-[10px] uppercase tracking-widest text-white font-mono font-bold leading-none truncate max-w-[150px] sm:max-w-none">
            {id === 'terminal' ? 'KUSHAGRA.OS TERMINAL' : windowState.title}
          </span>
        </div>
        
        {/* Right Side: Buttons + Screw */}
        <div className="flex items-center gap-2">
          <Keycap 
            variant="default"
            size="xs"
            onClick={(e) => { e.stopPropagation(); minimizeApp(id); }}
            className="origin-right"
          >
            <Minus size={12} className="text-gray-400" />
          </Keycap>
          <Keycap 
            variant="dark"
            size="xs"
            onClick={(e) => { e.stopPropagation(); closeApp(id); }}
            className="origin-right"
          >
            <X size={12} className="text-[#ff2a00]" />
          </Keycap>
          <div className="w-1.5 h-1.5 rounded-full bg-[#444] shadow-[inset_0_1px_1px_rgba(0,0,0,0.8)] ml-2 shrink-0" />
        </div>
      </div>

      {/* Content Area */}
      <div className="absolute top-12 bottom-0 left-0 right-0 overflow-hidden bg-texture-grain bg-[#0f0f11] p-1">
        <div className="absolute inset-0 pointer-events-none shadow-[var(--shadow-inner-bevel)] rounded-b-xl" />
        <div className="h-full w-full bg-[#0a0a0c] rounded-lg border border-[#1a1a1c] overflow-hidden relative flex flex-col">
          {children}
        </div>
      </div>
    </Rnd>
  );
};
