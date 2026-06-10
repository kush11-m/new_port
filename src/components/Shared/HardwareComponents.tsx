import React from "react";

// Reusable Metal Screw component with optional className
export const HexScrew: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div
    className={`w-2 h-2 rounded-full bg-gradient-to-br from-[#555] to-[#222] border border-[#111] shadow-[0_0.5px_0.5px_rgba(255,255,255,0.15),inset_0_0.5px_0_rgba(255,255,255,0.2)] flex items-center justify-center relative shrink-0 ${className}`}
  >
    {/* Dark slot/thread in screw head */}
    <div className="w-[4px] h-[0.8px] bg-[#111] rotate-45" />
  </div>
);

// Reusable ventilation grill component with optional className
export const VentGrill: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex gap-[3px] py-1 select-none ${className}`}>
    {[1, 2, 3, 4, 5, 6].map(i => (
      <div
        key={i}
        className="w-[3px] h-3 bg-[#09090b] rounded-full shadow-[inset_0_1px_1px_rgba(0,0,0,0.8)] border-r border-t border-[#2c2c2e]"
      />
    ))}
  </div>
);
