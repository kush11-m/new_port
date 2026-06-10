"use client";

import React from "react";
import { useOSStore, AppID } from "@/store/useOSStore";
import { Terminal, Folder, Briefcase, Activity } from "lucide-react";
import clsx from "clsx";
import { Keycap } from "../ui/Keycap";

const apps: { id: AppID; icon: React.ElementType; label: string }[] = [
  { id: "control-center", icon: Activity, label: "Control Center" },
  { id: "projects-lab", icon: Briefcase, label: "Projects Lab" },
  { id: "terminal", icon: Terminal, label: "Terminal" },
  { id: "archive", icon: Folder, label: "Archive" },
];

export const Dock = () => {
  const windows = useOSStore((state) => state.windows);
  const openApp = useOSStore((state) => state.openApp);
  const focusApp = useOSStore((state) => state.focusApp);
  const minimizeApp = useOSStore((state) => state.minimizeApp);
  const activeApp = useOSStore((state) => state.activeApp);

  const isAnyWindowOpen = Object.values(windows).some((win) => win.isOpen && !win.isMinimized);
  const [isHovered, setIsHovered] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [isInactive, setIsInactive] = React.useState(false);

  // Slide the dock up 2 seconds after the loading screen completes its main sequence (8.0s)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // Monitor cursor inactivity: hide taskbar after 5 seconds of no movement when no windows are open
  React.useEffect(() => {
    if (!visible) return;

    let inactivityTimer: NodeJS.Timeout;

    const resetInactivity = () => {
      setIsInactive(false);
      if (inactivityTimer) clearTimeout(inactivityTimer);

      // Only set autohide if no windows are open
      if (!isAnyWindowOpen) {
        inactivityTimer = setTimeout(() => {
          setIsInactive(true);
        }, 5000);
      }
    };

    resetInactivity();

    window.addEventListener("mousemove", resetInactivity);
    window.addEventListener("mousedown", resetInactivity);
    window.addEventListener("keydown", resetInactivity);

    return () => {
      if (inactivityTimer) clearTimeout(inactivityTimer);
      window.removeEventListener("mousemove", resetInactivity);
      window.removeEventListener("mousedown", resetInactivity);
      window.removeEventListener("keydown", resetInactivity);
    };
  }, [visible, isAnyWindowOpen]);

  // Automatically reset hover state when all windows are closed/minimized
  React.useEffect(() => {
    if (!isAnyWindowOpen) {
      setIsHovered(false);
    }
  }, [isAnyWindowOpen]);

  const handleAppClick = (id: AppID) => {
    const win = windows[id];
    if (win.isOpen) {
      if (win.isMinimized) {
        focusApp(id);
      } else if (activeApp === id) {
        minimizeApp(id);
      } else {
        focusApp(id);
      }
    } else {
      openApp(id);
    }
  };

  const [isSmallScreen, setIsSmallScreen] = React.useState(false);
  React.useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth <= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDockHidden = !visible || (!isSmallScreen && ((isAnyWindowOpen && !isHovered) || (isInactive && !isHovered)));

  return (
    <>
      {/* Invisible bottom hover trigger zone when windows are open */}
      {isAnyWindowOpen && (
        <div 
          className="absolute bottom-0 left-0 right-0 h-4 z-[9998] pointer-events-auto"
          onMouseEnter={() => setIsHovered(true)}
        />
      )}

      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={clsx(
          "absolute bottom-2 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-4 p-2 sm:p-3 bg-[#111113] rounded-2xl border border-[#222] shadow-[var(--shadow-panel)] backdrop-blur-md bg-opacity-90 transition-all duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          isDockHidden 
            ? "translate-y-[calc(100%+32px)] opacity-0 pointer-events-none z-0" 
            : "translate-y-0 opacity-100 pointer-events-auto z-[9999]"
        )}
      >
        <div className="absolute inset-0 rounded-2xl shadow-[var(--shadow-inner-bevel)] pointer-events-none" />
        {apps.map(({ id, icon: Icon, label }) => {
          const isOpen = windows[id].isOpen;
          const isMinimized = windows[id].isMinimized;
          const isActive = activeApp === id && !isMinimized;

          return (
            <div key={id} className="relative flex flex-col items-center">
              <Keycap
                onClick={() => handleAppClick(id)}
                title={label}
                variant={isActive ? "blue" : "dark"}
                active={isActive}
                size={isSmallScreen ? "sm" : "md"}
                className="group animate-none cursor-pointer"
              >
                <Icon 
                  className={clsx(
                    "w-4 h-4 sm:w-5 sm:h-5 transition-colors",
                    isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"
                  )} 
                />
              </Keycap>
              {isOpen && (
                <div 
                  className={clsx(
                    "absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full",
                    isSmallScreen ? "-bottom-2.5" : "-bottom-3",
                    isActive ? "bg-[#00e5ff] shadow-[0_0_5px_#00e5ff]" : "bg-gray-500"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};
