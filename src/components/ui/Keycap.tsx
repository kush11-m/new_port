"use client";

import React from 'react';

interface KeycapProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'dark' | 'blue' | 'orange' | 'silver';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'wide' | 'auto' | 'rect' | 'rect-sm';
  active?: boolean;
}

export const Keycap = React.forwardRef<HTMLButtonElement, KeycapProps>(
  ({ className = '', variant = 'default', size = 'md', active, children, ...props }, ref) => {
    
    // The base handles the dark sloping shadow and outer border
    const baseColors = {
      default: active
        ? "from-[#4a4a4c] to-[#262628] shadow-[0_6px_0_#0a0a0c,0_8px_15px_rgba(0,0,0,0.6)] border-b-2 border-[#1c1c1e]"
        : "from-[#3a3a3c] to-[#161618] shadow-[0_6px_0_#0a0a0c,0_8px_15px_rgba(0,0,0,0.6)] border-b-2 border-[#050505]",
      dark: active
        ? "from-[#323234] to-[#141416] shadow-[0_6px_0_#050505,0_8px_15px_rgba(0,0,0,0.8)] border-b-2 border-[#222]"
        : "from-[#222224] to-[#0a0a0c] shadow-[0_6px_0_#000000,0_8px_15px_rgba(0,0,0,0.9)] border-b-2 border-[#000000]",
      blue: "from-[#3b82f6] to-[#1e3a8a] shadow-[0_6px_0_#0f172a,0_8px_15px_rgba(37,99,235,0.4)] border-b-2 border-[#0f172a]",
      orange: "from-[#f97316] to-[#9a3412] shadow-[0_6px_0_#431407,0_8px_15px_rgba(234,88,12,0.4)] border-b-2 border-[#431407]",
      silver: "from-[#e5e7eb] to-[#9ca3af] shadow-[0_6px_0_#4b5563,0_8px_15px_rgba(0,0,0,0.3)] border-b-2 border-[#374151]",
    };

    // The face is the top of the keycap with an inner shadow mimicking the concave surface
    const faceColors = {
      default: active 
        ? "bg-[#3a3a3c] text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)] border border-[#444]"
        : "bg-[#2a2a2c] shadow-[inset_0_-3px_5px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.1)] text-gray-300",
      dark: active
        ? "bg-[#222224] text-[#00e5ff] shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] drop-shadow-[0_0_3px_rgba(0,229,255,0.5)] border border-[#333]"
        : "bg-[#161618] shadow-[inset_0_-3px_5px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(255,255,255,0.05)] text-gray-400",
      blue: "bg-[#2563eb] shadow-[inset_0_-3px_5px_rgba(0,0,0,0.5),inset_0_2px_4px_rgba(255,255,255,0.4)] text-white drop-shadow-[0_0_3px_white]",
      orange: "bg-[#ea580c] shadow-[inset_0_-3px_5px_rgba(0,0,0,0.5),inset_0_2px_4px_rgba(255,255,255,0.4)] text-white drop-shadow-[0_0_3px_white]",
      silver: active
        ? "bg-white text-black shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)]"
        : "bg-[#d1d5db] shadow-[inset_0_-3px_5px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.8)] text-gray-800",
    };

    const sizeClasses = {
      xs: "w-6 h-6",
      sm: "w-10 h-10",
      md: "w-16 h-16",
      lg: "w-20 h-20",
      wide: "h-16 px-8 min-w-[160px]",
      auto: "h-16 px-6 min-w-[80px]",
      rect: "h-12 px-5 min-w-[110px]",
      "rect-sm": "h-9 px-3.5 min-w-[80px]",
    };

    const isSmall = size === 'xs' || size === 'rect-sm';
    const baseRadius = isSmall ? 'rounded-lg' : 'rounded-[14px]';
    const faceRadius = isSmall ? 'rounded-md' : 'rounded-[10px]';

    return (
      <button 
        ref={ref}
        className={`relative group outline-none transition-all active:translate-y-[6px] ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {/* Base Extrusion - slightly rounded square */}
        <div className={`w-full h-full ${baseRadius} p-[3px] pb-[5px] bg-gradient-to-b transition-all duration-75 ${baseColors[variant]} group-active:translate-y-[0px] group-active:shadow-[0_0px_0_#000,0_0px_0px_rgba(0,0,0,0)]`}>
          {/* Top Face - slightly rounded square */}
          <div className={`w-full h-full ${faceRadius} flex items-center justify-center transition-all duration-75 font-mono font-bold text-xs tracking-wider ${faceColors[variant]} group-active:shadow-[inset_0_3px_6px_rgba(0,0,0,0.8),inset_0_-1px_2px_rgba(255,255,255,0.05)]`}>
            {children}
          </div>
        </div>
      </button>
    );
  }
);
Keycap.displayName = "Keycap";
