"use client";

import React, { useEffect, useState } from "react";
import { useOSStore, AppID } from "@/store/useOSStore";
import { Window } from "./Window";
import { Dock } from "./Dock";
import { AsciiWallpaper } from "./AsciiWallpaper";
import { CustomCursor } from "./CustomCursor";
import { LoadingScreen } from "../ui/LoadingScreen";

import ControlCenterApp from "../Applications/ControlCenterApp";
import ProjectsLabApp from "../Applications/ProjectsLabApp";
import TerminalApp from "../Applications/TerminalApp";
import ArchiveApp from "../Applications/ArchiveApp";
import PreviewerApp from "../Applications/PreviewerApp";

const AppComponents: Record<AppID, React.FC> = {
  "control-center": ControlCenterApp,
  "projects-lab": ProjectsLabApp,
  "terminal": TerminalApp,
  "archive": ArchiveApp,
  "previewer": PreviewerApp,
};

const TRACKS = ["/Moog_City.mp3", "/Swimming.mp3"];
let globalAudio: HTMLAudioElement | null = null;
let currentTrackIndex = 0;

export const Desktop = () => {
  const windows = useOSStore((state) => state.windows);
  const [mounted, setMounted] = useState(false);
  const [loadingState, setLoadingState] = useState<'loading' | 'fading' | 'done'>('loading');
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrackName, setCurrentTrackName] = useState("");
  const [playbackBlocked, setPlaybackBlocked] = useState(false);

  const isMutedRef = React.useRef(isMuted);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    setMounted(true);
    
    // Play the loading animation for 6 seconds, then fade out over 1.2 seconds
    const fadeTimer = setTimeout(() => {
      setLoadingState('fading');
    }, 6000);
    const doneTimer = setTimeout(() => {
      setLoadingState('done');
    }, 7200);

    // Audio setup
    let nextTrackIndex = 0;
    try {
      const lastTrack = localStorage.getItem("kushagra_os_last_track");
      if (lastTrack !== null) {
        nextTrackIndex = (parseInt(lastTrack, 10) + 1) % TRACKS.length;
      }
      localStorage.setItem("kushagra_os_last_track", nextTrackIndex.toString());
    } catch (e) {
      console.warn("localStorage not available:", e);
    }
    
    currentTrackIndex = nextTrackIndex;

    if (typeof window !== "undefined") {
      let justCreated = false;
      if (!globalAudio) {
        globalAudio = new Audio(TRACKS[currentTrackIndex]);
        globalAudio.loop = false;
        globalAudio.volume = 0.10;
        justCreated = true;
      }

      const audio = globalAudio;

      const updateTrackName = (src: string) => {
        const name = src.split("/").pop()?.replace(".mp3", "").replace("_", " ") || "";
        setCurrentTrackName(name);
      };
      updateTrackName(audio.src);

      const applyStartTime = (el: HTMLAudioElement) => {
        if (el.src.includes("Moog_City")) {
          const seek = () => {
            el.currentTime = 5;
          };
          if (el.readyState >= 1) {
            seek();
          } else {
            el.addEventListener("loadedmetadata", seek, { once: true });
          }
        }
      };

      if (justCreated) {
        applyStartTime(audio);
      }

      const handleEnded = () => {
        currentTrackIndex = (currentTrackIndex + 1) % TRACKS.length;
        audio.src = TRACKS[currentTrackIndex];
        audio.load();
        applyStartTime(audio);
        updateTrackName(TRACKS[currentTrackIndex]);
        audio.play().catch(e => console.log("Autoplay blocked:", e));
      };

      audio.addEventListener("ended", handleEnded);

      // Attempt to autoplay
      audio.play()
        .then(() => {
          setIsMuted(false);
          setPlaybackBlocked(false);
        })
        .catch(e => {
          console.log("Autoplay blocked. Waiting for click gesture to play.", e);
          setIsMuted(false); // Do not mute by default, keep state active
          setPlaybackBlocked(true);
        });

      const handleUserGesture = () => {
        if (audio.paused && !isMutedRef.current) {
          audio.play().then(() => {
            setIsMuted(false);
            setPlaybackBlocked(false);
          }).catch(e => console.log("Play gesture failed:", e));
        }
        window.removeEventListener("click", handleUserGesture);
        window.removeEventListener("touchstart", handleUserGesture);
      };
      window.addEventListener("click", handleUserGesture);
      window.addEventListener("touchstart", handleUserGesture);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(doneTimer);
        audio.removeEventListener("ended", handleEnded);
        window.removeEventListener("click", handleUserGesture);
        window.removeEventListener("touchstart", handleUserGesture);
      };
    }
    
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const toggleMute = () => {
    if (!globalAudio) return;
    const audio = globalAudio;
    if (audio.paused) {
      audio.play().then(() => {
        setIsMuted(false);
        setPlaybackBlocked(false);
      }).catch(e => console.log(e));
    } else {
      audio.pause();
      setIsMuted(true);
      setPlaybackBlocked(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black selection:bg-[#00e5ff] selection:text-black font-sans">
      {/* Loading Screen Overlay */}
      {loadingState !== 'done' && (
        <div className={`absolute inset-0 z-[9999] transition-opacity duration-1000 ease-in-out ${
          loadingState === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
        }`}>
          <LoadingScreen 
            isMuted={isMuted}
            toggleMute={toggleMute}
            currentTrackName={currentTrackName}
            playbackBlocked={playbackBlocked}
          />
        </div>
      )}

      {/* Floating Audio Controller on Desktop (visible after loading screen is gone) */}
      {loadingState === 'done' && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[9999] pointer-events-auto">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-[#111113]/85 border border-[#2c2c2e] hover:border-[#333] rounded-lg text-[8px] sm:text-[10px] font-mono tracking-wider cursor-pointer transition-all backdrop-blur-md select-none active:translate-y-[1px] shadow-[var(--shadow-panel)]"
            title="Toggle Audio Playback"
          >
            <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${isMuted ? 'bg-orange-500 shadow-[0_0_4px_#ff6b00]' : 'bg-green-500 shadow-[0_0_4px_#00ff66]'}`} />
            <span className="text-gray-400 font-bold">{isMuted ? "MUTED" : "PLAYING"}</span>
            <span className="text-gray-500 max-w-[80px] sm:max-w-none truncate">[{currentTrackName}]</span>
          </button>
        </div>
      )}

      {/* Dynamic ASCII Solar System Wallpaper */}
      <AsciiWallpaper />
      
      {/* Render Windows */}
      {Object.entries(windows).map(([id, winState]) => {
        const AppContent = AppComponents[id as AppID];
        return (
          <Window key={id} id={id as AppID}>
            {AppContent ? <AppContent /> : <div className="text-gray-500">App not found</div>}
          </Window>
        );
      })}

      {/* Dock */}
      <Dock />

      {/* Custom HUD Cursor */}
      <CustomCursor />
    </div>
  );
};
