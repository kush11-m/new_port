"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cpu, User, Settings, Lock, Grid, MapPin, Bell, LogOut, ArrowRight, Maximize2, Code2, Trophy, Layers, GitBranch, Calendar, Folder, Download, Mail, Phone, Sliders, Terminal, LayoutGrid, Activity } from "lucide-react";
import { Keycap } from "../ui/Keycap";
import KushagraOSHero from "../Hero/KushagraOSHero";
import { KushagraOSContact } from "../Hero/KushagraOSContact";
import { useOSStore } from "@/store/useOSStore";

import { HexScrew, VentGrill } from "../Shared/HardwareComponents";

// Custom GitHub SVG Icon component
const GithubIcon = ({ size = 12, className = "" }) => (
  <svg 
    role="img" 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    className={className}
    fill="currentColor"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

// Skill items catalog
interface Skill {
  name: string;
  category: "frontend" | "backend" | "ai" | "design" | "devops";
  level: "EXPERT" | "ADVANCED" | "PROFICIENT" | "INTERMEDIATE";
  projects: string;
  years: string;
}

const skillsList: Skill[] = [
  { name: "React / Next.js", category: "frontend", level: "EXPERT", projects: "20+", years: "4+" },
  { name: "TypeScript", category: "frontend", level: "EXPERT", projects: "18+", years: "4+" },
  { name: "Node.js", category: "backend", level: "ADVANCED", projects: "15+", years: "3+" },
  { name: "Python", category: "backend", level: "ADVANCED", projects: "12+", years: "3+" },
  { name: "AI Engineering", category: "ai", level: "PROFICIENT", projects: "8+", years: "2+" },
  { name: "UI/UX Design", category: "design", level: "ADVANCED", projects: "15+", years: "4+" },
  { name: "Databases", category: "backend", level: "ADVANCED", projects: "12+", years: "3+" },
  { name: "DevOps", category: "devops", level: "INTERMEDIATE", projects: "6+", years: "2+" },
];

const categoryDetails = {
  frontend: { text: "text-[#3b82f6]", border: "border-[#3b82f6]/40", bg: "bg-[#3b82f6]", shadow: "shadow-[0_0_8px_#3b82f6]", hex: "#3b82f6", label: "FRONTEND" },
  backend: { text: "text-[#ff6b00]", border: "border-[#ff6b00]/40", bg: "bg-[#ff6b00]", shadow: "shadow-[0_0_8px_#ff6b00]", hex: "#ff6b00", label: "BACKEND" },
  ai: { text: "text-[#00e5ff]", border: "border-[#00e5ff]/40", bg: "bg-[#00e5ff]", shadow: "shadow-[0_0_8px_#00e5ff]", hex: "#00e5ff", label: "AI_CORE" },
  design: { text: "text-[#a855f7]", border: "border-[#a855f7]/40", bg: "bg-[#a855f7]", shadow: "shadow-[0_0_8px_#a855f7]", hex: "#a855f7", label: "UI_UX_DSGN" },
  devops: { text: "text-[#00ff66]", border: "border-[#00ff66]/40", bg: "bg-[#00ff66]", shadow: "shadow-[0_0_8px_#00ff66]", hex: "#00ff66", label: "DEVOPS" },
};

// System Metrics catalog
const metricsList = [
  { label: "PROJECTS BUILT", value: "15+", activeSegments: 14, icon: Code2 },
  { label: "TECH STACKS", value: "25+", activeSegments: 17, icon: Layers },
  { label: "HACKATHONS", value: "08", activeSegments: 8, icon: Trophy },
  { label: "OPEN SOURCE PRS", value: "30+", activeSegments: 18, icon: GitBranch },
  { label: "YEARS CODING", value: "4+", activeSegments: 5, icon: Calendar },
];

const ControlCenterApp = () => {
  const closeApp = useOSStore((state) => state.closeApp);
  const [activeTab, setActiveTab] = useState<'dash' | 'com'>('dash');
  // Skill Matrix active selector index
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const activeSkill = skillsList[activeSkillIndex];
  const catColor = categoryDetails[activeSkill.category];

  // Rotate dial smoothly based on skill index (360 degrees / 8 skills = 45 degrees per step)
  const rotationAngle = activeSkillIndex * (360 / skillsList.length);



  return (
    <div className="h-full w-full p-2 sm:p-4 flex flex-col lg:flex-row gap-4 text-gray-300 bg-[#0d0d0f] overflow-y-auto lg:overflow-hidden select-none font-mono">
      
      {/* Sidebar Navigation - Reduced roundness (rounded-xl lg:rounded-2xl) */}
      <div className="w-full lg:w-[88px] h-auto lg:h-auto lg:self-stretch bg-gradient-to-b from-[#161619] to-[#0e0e10] border border-[#2c2c2e] rounded-xl lg:rounded-2xl shadow-[var(--shadow-panel)] flex flex-row lg:flex-col items-center justify-between p-3 lg:py-6 lg:px-0 shrink-0 relative overflow-hidden sticky top-0 lg:relative lg:top-auto z-40">
        {/* Subtle brushed highlight on top */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#444] to-transparent opacity-35" />
        
        {/* Corner Screws for the sidebar plate (hidden on horizontal layout) */}
        <div className="absolute top-2 left-2 hidden lg:block"><HexScrew /></div>
        <div className="absolute top-2 right-2 hidden lg:block"><HexScrew /></div>
        <div className="absolute bottom-2 left-2 hidden lg:block"><HexScrew /></div>
        <div className="absolute bottom-2 right-2 hidden lg:block"><HexScrew /></div>

        {/* Top Section */}
        <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-6">
          {/* Logo / Top Icon */}
          <div className="w-10 h-10 flex items-center justify-center shrink-0 relative">
            <Activity size={24} className="text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]" />
            <div className="absolute -bottom-1 w-8 h-[2px] bg-[#222] hidden lg:block" />
          </div>
          
          {/* Top/Left Divider */}
          <div className="w-[1px] h-10 lg:w-10 lg:h-[1px] bg-[#1f1f22] border-r lg:border-r-0 lg:border-b border-[#000] shrink-0" />
        </div>

        {/* Nav Icons - Centered */}
        <div className="flex flex-row lg:flex-col gap-4 items-center justify-center py-1 px-2">
          
          <div className="flex flex-col items-center shrink-0">
            <Keycap 
              variant={activeTab === 'dash' ? 'blue' : 'default'} 
              size="md" 
              onClick={() => setActiveTab('dash')}
              className="cursor-pointer animate-none"
            >
              <LayoutGrid size={20} />
            </Keycap>
            <span className={`text-[8px] font-mono tracking-widest uppercase mt-1.5 font-bold transition-colors duration-200 ${
              activeTab === 'dash' ? 'text-[#00e5ff]' : 'text-gray-500'
            }`}>
              DASH
            </span>
          </div>

          <div className="flex flex-col items-center shrink-0">
            <Keycap 
              variant={activeTab === 'com' ? 'blue' : 'default'} 
              size="md" 
              onClick={() => setActiveTab('com')}
              className="cursor-pointer animate-none"
            >
              <Phone size={20} />
            </Keycap>
            <span className={`text-[8px] font-mono tracking-widest uppercase mt-1.5 font-bold transition-colors duration-200 ${
              activeTab === 'com' ? 'text-[#00e5ff]' : 'text-gray-500'
            }`}>
              COM
            </span>
          </div>

        </div>
        
        {/* Bottom Section */}
        <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-6">
          {/* Bottom/Right Divider */}
          <div className="w-[1px] h-10 lg:w-10 lg:h-[1px] bg-[#1f1f22] border-r lg:border-r-0 lg:border-b border-[#000] shrink-0" />

          {/* Bottom Icon */}
          <div className="flex flex-col items-center shrink-0">
            <Keycap variant="orange" size="md" onClick={() => closeApp('control-center')} className="cursor-pointer"><LogOut size={20} /></Keycap>
            <span className="text-[8px] font-mono tracking-widest text-[#ff6b00] uppercase mt-1.5 font-bold">EXIT</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-w-0 lg:h-full lg:self-stretch">
        
        {/* Center Large Panel - Kushagra.OS CPU Redesign */}
        {activeTab === 'dash' ? <KushagraOSHero /> : <KushagraOSContact />}

        {/* Right Column */}
        <div className="w-full lg:w-[320px] h-auto lg:h-full flex flex-col gap-4 shrink-0 overflow-y-auto no-scrollbar">
          
          {/* MODULE 1: System Metrics */}
          <div className="h-72 sm:h-80 lg:h-[43%] bg-gradient-to-b from-[#141417] to-[#0c0c0e] border border-[#2c2c2e] rounded-xl lg:rounded-2xl shadow-[var(--shadow-panel)] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden shrink-0">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#444] to-transparent opacity-35" />
            {/* Corner Screws */}
            <div className="absolute top-2 left-2"><HexScrew /></div>
            <div className="absolute top-2 right-2"><HexScrew /></div>
            
            <div className="flex justify-between items-start mt-2">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">SYSTEM METRICS</h3>
                <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest font-bold block mt-0.5">LIVE PORTFOLIO DATA</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#09090b] px-2 py-0.5 rounded border border-[#222]/30 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] shadow-[0_0_4px_#00ff66] animate-pulse" />
                <span className="text-[6px] sm:text-[7px] font-mono text-gray-500 tracking-wider">LAST UPDATED: NOW</span>
              </div>
            </div>

            {/* Metrics List - Row format: [Icon] [Label] [20-Segment LED bar] [Value] */}
            <div className="flex-grow flex flex-col justify-center gap-3.5 my-3">
              {metricsList.map((m, index) => {
                const IconComponent = m.icon;
                return (
                  <div key={index} className="flex items-center gap-2.5 w-full">
                    
                    {/* Recessed Circular Icon Container */}
                    <div className="w-6 h-6 rounded-full bg-[#0a0a0c] border border-[#222]/80 flex items-center justify-center shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.9),0_0.5px_0.5px_rgba(255,255,255,0.05)] shrink-0">
                      <IconComponent size={11} className="text-gray-400" />
                    </div>

                    {/* Metric Label */}
                    <div className="w-24 sm:w-28 text-[8px] sm:text-[9px] font-bold text-gray-400 tracking-wider uppercase font-mono truncate shrink-0">
                      {m.label}
                    </div>
                    
                    {/* 20-Segment LED progress bar - VU meter style */}
                    <div className="flex-1 grid grid-cols-20 gap-[1.5px] bg-[#09090b] p-0.5 rounded border border-[#222]/40 shadow-inner select-none h-3 items-center">
                      {Array.from({ length: 20 }).map((_, segmentIndex) => {
                        const isLit = segmentIndex < m.activeSegments;
                        
                        let litColor = "bg-[#00ff66] shadow-[0_0_3px_#00ff66]";
                        if (segmentIndex >= 15) {
                          litColor = "bg-[#ff3b30] shadow-[0_0_3px_#ff3b30]";
                        } else if (segmentIndex >= 10) {
                          litColor = "bg-[#ff6b00] shadow-[0_0_3px_#ff6b00]";
                        }

                        return (
                          <div 
                            key={segmentIndex} 
                            className={`h-2 rounded-[0.5px] transition-all duration-300 ${isLit ? litColor : "bg-[#161619]"}`} 
                          />
                        );
                      })}
                    </div>

                    {/* Right Aligned Value */}
                    <div className="w-8 text-right text-[10px] sm:text-xs font-bold text-[#e5e5e5] font-mono leading-none shrink-0">
                      {m.value}
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Printed telemetry footer labels */}
            <div className="flex justify-between items-center pt-2 border-t border-[#1a1a1c]/80 text-[7px] font-mono text-gray-600 tracking-wider">
              <span>SYS_METRICS v2.4</span>
              <span>MODULE_ID: KM-TM-02</span>
              <span className="text-[#00ff66] font-bold">STATUS: OPERATIONAL</span>
            </div>
          </div>

          {/* MODULE 2: Skill Matrix */}
          <div className="flex-1 bg-gradient-to-b from-[#141417] to-[#0c0c0e] border border-[#2c2c2e] rounded-xl lg:rounded-2xl shadow-[var(--shadow-panel)] p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#444] to-transparent opacity-35" />
            {/* Corner Screws */}
            <div className="absolute bottom-2 left-2"><HexScrew /></div>
            <div className="absolute bottom-2 right-2"><HexScrew /></div>

            {/* Header Area */}
            <div className="flex justify-between items-start mt-2">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">SKILL MATRIX</h3>
                <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest font-bold block mt-0.5">ENGINEERING CAPABILITIES</span>
              </div>
              <VentGrill />
            </div>

            {/* Interactive Grid of skills selectors */}
            <div className="grid grid-cols-2 gap-1.5 my-3.5">
              {skillsList.map((skill, index) => {
                const isActive = activeSkillIndex === index;
                const skillColor = categoryDetails[skill.category];
                return (
                  <button
                    key={index}
                    onClick={() => setActiveSkillIndex(index)}
                    className={`px-2 py-1.5 rounded-lg text-[9px] font-bold tracking-tight text-left transition-all duration-100 flex items-center justify-between border ${
                      isActive 
                        ? "bg-[#09090b] border-current shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" 
                        : "bg-[#111113] border-[#2c2c2e]/60 hover:border-[#3c3c3e] text-gray-500 hover:text-gray-300"
                    }`}
                    style={{ color: isActive ? skillColor.hex : undefined }}
                  >
                    <span className="truncate mr-1">{skill.name}</span>
                    <div 
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300 ${
                        isActive ? skillColor.bg + " " + skillColor.shadow : "bg-gray-800"
                      }`} 
                    />
                  </button>
                );
              })}
            </div>

            {/* Dial and OLED Parameter display row */}
            <div className="flex items-center gap-3 bg-[#111113] p-3 rounded-lg border border-[#2c2c2e]/40 shadow-inner">
              
              {/* Dial knob with glowing ticks */}
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <div className="absolute inset-0 rounded-full border border-[#222] pointer-events-none" />
                
                {/* 12 dial arcs/ticks pointing to levels */}
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i * 30 - 90) * Math.PI / 180;
                    const r = 42; 
                    const x = 50 + r * Math.cos(angle);
                    const y = 50 + r * Math.sin(angle);
                    
                    let numSegments = 3;
                    if (activeSkill.level === "EXPERT") numSegments = 12;
                    else if (activeSkill.level === "ADVANCED") numSegments = 9;
                    else if (activeSkill.level === "PROFICIENT") numSegments = 6;
                    
                    const isLit = i < numSegments;
                    
                    return (
                      <div 
                        key={i} 
                        className="absolute w-[2px] h-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300"
                        style={{ 
                          left: `${x}%`, 
                          top: `${y}%`, 
                          transform: `rotate(${i * 30}deg)`,
                          backgroundColor: isLit ? catColor.hex : '#1d1d20',
                          boxShadow: isLit ? `0 0 5px ${catColor.hex}` : 'none'
                        }}
                      />
                    );
                  })}
                </div>

                {/* Knob body rotates based on index (45deg increments) */}
                <motion.div 
                  animate={{ rotate: rotationAngle }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  onClick={() => setActiveSkillIndex((activeSkillIndex + 1) % skillsList.length)}
                  className="relative w-18 h-18 rounded-full bg-gradient-to-br from-[#2a2a2c] to-[#0a0a0c] shadow-[0_5px_12px_rgba(0,0,0,0.85),inset_0_1px_1.5px_rgba(255,255,255,0.06)] border border-[#1c1c1e] flex items-center justify-center cursor-pointer select-none hover:scale-[1.02] active:scale-[0.98]"
                >
                  <div className="w-13 h-13 rounded-full bg-[#0d0d0f] shadow-[inset_0_3px_8px_rgba(0,0,0,0.95)] border border-[#222] flex items-center justify-center relative">
                    {/* Dial pointer dot */}
                    <div 
                      className="w-1.5 h-1.5 rounded-full absolute top-1.5 transition-all duration-300 shadow-md" 
                      style={{ backgroundColor: catColor.hex, boxShadow: `0 0 6px ${catColor.hex}` }}
                    />
                  </div>
                </motion.div>

              </div>

              {/* OLED Screen parameter reader */}
              <div className="flex-grow bg-[#09090b] border border-[#222]/80 rounded-lg p-2.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.85)] font-mono min-w-0 relative flex flex-col justify-center">
                {/* CRT grid glare effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none rounded-lg" />
                
                <div className="text-[7px] text-gray-500 uppercase tracking-widest font-bold mb-1">SKILL_METRICS</div>
                
                <div className="space-y-1">
                  <div className="text-[7px] text-gray-500 leading-none">LEVEL:</div>
                  <div 
                    className="text-[11px] font-bold tracking-wider transition-all duration-300 leading-none uppercase"
                    style={{ color: catColor.hex, textShadow: `0 0 4px ${catColor.hex}` }}
                  >
                    {activeSkill.level}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-1 mt-1 border-t border-[#222]/80 pt-1 leading-tight">
                    <div>
                      <div className="text-[6px] text-gray-500">PROJECTS:</div>
                      <div className="text-[9px] font-bold text-white font-mono">{activeSkill.projects}</div>
                    </div>
                    <div>
                      <div className="text-[6px] text-gray-500">EXP_YRS:</div>
                      <div className="text-[9px] font-bold text-white font-mono">{activeSkill.years}</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Printed telemetry footer labels */}
            <div className="flex justify-between items-center pt-2 border-t border-[#1a1a1c]/80 text-[7px] font-mono text-gray-600 tracking-wider">
              <span>SKILL_CORE v1.4</span>
              <span>MODULE_ID: KM-SK-01</span>
              <span className="uppercase font-bold transition-colors duration-300" style={{ color: catColor.hex }}>CAT: {catColor.label}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ControlCenterApp;
