"use client";

import React from "react";
import { ShaderLabComposition, type ShaderLabConfig } from "@basementstudio/shader-lab";

const config: ShaderLabConfig = {
  "layers": [
    {
      "blendMode": "normal",
      "compositeMode": "filter",
      "maskConfig": {
        "invert": false,
        "mode": "multiply",
        "source": "luminance"
      },
      "hue": 0,
      "id": "8f621e7b-a310-46d7-a2ed-6c015473d2bc",
      "kind": "effect",
      "name": "CRT",
      "opacity": 1,
      "params": {
        "crtMode": "slot-mask",
        "cellSize": 6,
        "scanlineIntensity": 0.17,
        "maskIntensity": 1,
        "barrelDistortion": 0.15,
        "chromaticAberration": 2,
        "beamFocus": 0.58,
        "brightness": 1.2,
        "highlightDrive": 1,
        "highlightThreshold": 0.62,
        "shoulder": 0.25,
        "chromaRetention": 1.15,
        "shadowLift": 0.16,
        "persistence": 0.18,
        "vignetteIntensity": 0.45,
        "flickerIntensity": 0.2,
        "glitchIntensity": 0.13,
        "glitchSpeed": 5,
        "signalArtifacts": 0.45,
        "bloomEnabled": true,
        "bloomIntensity": 0.05,
        "bloomThreshold": 0,
        "bloomRadius": 24,
        "bloomSoftness": 0.2
      },
      "saturation": 1,
      "type": "crt",
      "visible": true
    },
    {
      "blendMode": "normal",
      "compositeMode": "filter",
      "maskConfig": {
        "invert": false,
        "mode": "multiply",
        "source": "luminance"
      },
      "hue": 0,
      "id": "6bfa2084-cf57-4f8a-bb49-57cfa1c74b1c",
      "kind": "effect",
      "name": "Dithering",
      "opacity": 1,
      "params": {
        "preset": "custom",
        "algorithm": "bayer-4x4",
        "colorMode": "source",
        "monoColor": "#f5f5f0",
        "shadowColor": "#101010",
        "highlightColor": "#f5f2e8",
        "pixelSize": 2,
        "spread": 0.5,
        "levels": 3,
        "dotScale": 1,
        "animateDither": false,
        "ditherSpeed": 1,
        "chromaticSplit": false
      },
      "saturation": 1,
      "type": "dithering",
      "visible": true
    },
    {
      "blendMode": "normal",
      "compositeMode": "mask",
      "maskConfig": {
        "invert": false,
        "mode": "multiply",
        "source": "luminance"
      },
      "hue": 0,
      "id": "0e3136ed-a783-4527-888d-269caeb49a9f",
      "kind": "source",
      "name": "Text",
      "opacity": 1,
      "params": {
        "text": "kush",
        "anchor": "center",
        "offset": [
          0,
          0.08
        ],
        "fontSize": 201,
        "fontFamily": "sans",
        "fontWeight": 800,
        "letterSpacing": -0.1,
        "textColor": "#ffffff",
        "backgroundColor": "#000000",
        "backgroundAlpha": 1
      },
      "saturation": 1,
      "type": "text",
      "visible": true
    },
    {
      "blendMode": "normal",
      "compositeMode": "filter",
      "maskConfig": {
        "invert": false,
        "mode": "multiply",
        "source": "luminance"
      },
      "hue": 0,
      "id": "99109d60-a6ce-44a8-9832-24905d6c14bb",
      "kind": "effect",
      "name": "Pattern",
      "opacity": 1,
      "params": {
        "cellSize": 8,
        "preset": "bars",
        "colorMode": "source",
        "monoColor": "#f5f5f0",
        "bgOpacity": 0.16,
        "invert": false,
        "customColorCount": 4,
        "customLuminanceBias": 0,
        "customBgColor": "#F5F5F0",
        "customColor1": "#0d1014",
        "customColor2": "#4d5057",
        "customColor3": "#969aa2",
        "customColor4": "#e1e2de",
        "bloomEnabled": true,
        "bloomIntensity": 8,
        "bloomThreshold": 0.03,
        "bloomRadius": 9.5,
        "bloomSoftness": 0.79
      },
      "saturation": 1,
      "type": "pattern",
      "visible": true
    },
    {
      "blendMode": "normal",
      "compositeMode": "filter",
      "maskConfig": {
        "invert": false,
        "mode": "multiply",
        "source": "luminance"
      },
      "hue": 0,
      "id": "a924d323-7026-4b54-8738-355ef0d17009",
      "kind": "source",
      "name": "Gradient",
      "opacity": 1,
      "params": {
        "preset": "neon-glow",
        "activePoints": 2,
        "point1Color": "#252525",
        "point1Position": [
          0,
          0
        ],
        "point1Weight": 0.6,
        "point2Color": "#7F7F7F",
        "point2Position": [
          -0.7,
          -0.5
        ],
        "point2Weight": 1.3,
        "point3Color": "#662626",
        "point3Position": [
          0.8,
          0.3
        ],
        "point3Weight": 1.1,
        "point4Color": "#220033",
        "point4Position": [
          0.2,
          -0.8
        ],
        "point4Weight": 0.9,
        "point5Color": "#1a0a2e",
        "point5Position": [
          -0.5,
          0.7
        ],
        "point5Weight": 1,
        "noiseType": "voronoi",
        "noiseSeed": 93.1,
        "warpAmount": 0.3,
        "warpScale": 3,
        "warpIterations": 3,
        "warpDecay": 1,
        "warpBias": 0.35,
        "vortexAmount": -0.25,
        "animate": true,
        "motionAmount": 0.81,
        "motionSpeed": 2,
        "falloff": 3.5,
        "tonemapMode": "totos",
        "glowStrength": 0,
        "glowThreshold": 0,
        "grainAmount": 0,
        "vignetteStrength": 0.1,
        "vignetteRadius": 1.5,
        "vignetteSoftness": 1
      },
      "saturation": 1.15,
      "type": "gradient",
      "visible": true
    }
  ],
  "timeline": {
    "duration": 8,
    "loop": true,
    "tracks": []
  }
};

interface LoadingScreenProps {
  isMuted: boolean;
  toggleMute: () => void;
  currentTrackName: string;
  playbackBlocked?: boolean;
}

export function LoadingScreen({ isMuted, toggleMute, currentTrackName, playbackBlocked = false }: LoadingScreenProps) {
  const [progress, setProgress] = React.useState(0);
  const [statusText, setStatusText] = React.useState("INITIALIZING KERNEL...");
  const [opacity, setOpacity] = React.useState(0);
  const [barWidth, setBarWidth] = React.useState(40);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setBarWidth(window.innerWidth <= 640 ? 22 : 40);
      setIsMobile(window.innerWidth <= 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  React.useEffect(() => {
    // Smooth container fade-in on mount
    const fadeTimer = setTimeout(() => {
      setOpacity(1);
    }, 50);

    const startTime = Date.now();
    const duration = 6000; // 6 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);
      
      if (pct < 15) {
        setStatusText("INITIALIZING SYSTEM KERNEL...");
      } else if (pct < 35) {
        setStatusText("LOADING GRAPHICS ENGINE (WEBGPU)...");
      } else if (pct < 55) {
        setStatusText("MOUNTING FILESYSTEMS...");
      } else if (pct < 75) {
        setStatusText("CONSTRUCTING WORKSPACE...");
      } else if (pct < 92) {
        setStatusText("BOOTING KUSHAGRA OS...");
      } else {
        setStatusText("READY.");
      }

      if (pct >= 100) {
        clearInterval(interval);
      }
    }, 30);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimer);
    };
  }, []);

  const filledCount = Math.floor((progress / 100) * barWidth);
  const emptyCount = barWidth - filledCount;
  const barText = "█".repeat(filledCount) + "░".repeat(emptyCount);

  const dynamicConfig = React.useMemo(() => {
    const textLayerIndex = config.layers.findIndex(l => l.name === "Text");
    if (textLayerIndex !== -1 && isMobile) {
      const nextConfig = JSON.parse(JSON.stringify(config));
      nextConfig.layers[textLayerIndex].params.fontSize = 110;
      nextConfig.layers[textLayerIndex].params.offset = [0, 0.05];
      return nextConfig;
    }
    return config;
  }, [isMobile]);

  return (
    <div 
      className="w-full h-full flex flex-col items-center justify-center text-white bg-black select-none"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 99999,
        pointerEvents: "auto"
      }}
    >
      {/* Floating Audio Controller */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 sm:top-6 sm:right-6 sm:left-auto sm:translate-x-0 z-[100002] pointer-events-auto">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleMute();
          }}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-[#111113]/90 hover:bg-[#161619] border border-neutral-700 hover:border-neutral-500 rounded-lg text-[8px] sm:text-[10px] font-mono tracking-wider cursor-pointer transition-all active:translate-y-[1px] shadow-lg text-white font-bold whitespace-nowrap"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${
            playbackBlocked 
              ? 'bg-amber-500 shadow-[0_0_4px_#ffbf00] animate-pulse' 
              : isMuted 
                ? 'bg-orange-500 shadow-[0_0_4px_#ff6b00]' 
                : 'bg-green-500 shadow-[0_0_4px_#00ff66]'
          }`} />
          <span>
            {playbackBlocked 
              ? "TAP TO PLAY AUDIO" 
              : isMuted 
                ? "MUTED" 
                : "PLAYING"}
          </span>
          {currentTrackName && <span className="text-neutral-500 font-normal">[{currentTrackName}]</span>}
        </button>
      </div>

      {/* Content wrapper that slowly fades in over 1.5 seconds from black */}
      <div 
        className="w-full h-full relative"
        style={{
          opacity: opacity,
          transition: "opacity 1.5s ease-out" // Slow 1.5s fade-in
        }}
      >
        {/* Shader Composition Background with explicit dimensions */}
        <div className="w-full h-full absolute inset-0 overflow-hidden">
          <ShaderLabComposition 
            config={dynamicConfig} 
            style={{ width: "100vw", height: "100vh" }}
          />
        </div>

        {/* ASCII Loading Bar Overlay */}
        <div 
          className="absolute top-[calc(50%+45px)] left-1/2 -translate-x-1/2 flex flex-col items-center font-mono text-[10px] sm:text-xs text-[#00ff66] tracking-wider pointer-events-none z-[100000] w-full max-w-[90%] sm:max-w-none"
          style={{
            textShadow: "0 0 6px rgba(0, 255, 102, 0.4)"
          }}
        >
          <div className="mb-2 text-neutral-400 uppercase tracking-widest text-[8px] sm:text-[10px] text-center px-4 truncate max-w-full">
            {statusText}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-neutral-400">LOAD:</span>
            <span className="text-white font-bold tracking-normal text-[8px] sm:text-xs" style={{ textShadow: "0 0 6px rgba(255, 255, 255, 0.5)" }}>[{barText}]</span>
            <span className="w-8 sm:w-10 text-right font-bold text-white text-[10px] sm:text-xs" style={{ textShadow: "0 0 6px rgba(255, 255, 255, 0.5)" }}>{progress}%</span>
          </div>
          {playbackBlocked && (
            <div 
              className="mt-4 text-[#00e5ff] text-[8px] sm:text-[10px] uppercase font-bold tracking-[0.2em] animate-pulse text-center"
              style={{
                textShadow: "0 0 6px rgba(0, 229, 255, 0.5)"
              }}
            >
              [ TAP ANYWHERE TO ENABLE AUDIO ]
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
