"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Globe, Wifi, Radio, ExternalLink } from "lucide-react";
import { HexScrew, VentGrill } from "../Shared/HardwareComponents";
import { Keycap } from "../ui/Keycap";
import "./KushagraOSContact.css";

/* ---- Custom Brand SVG Icons ---- */
const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
  </svg>
);

/* ---- Custom LeetCode SVG Icon ---- */
const LeetcodeIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    className={className} 
    fill="currentColor"
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

interface SocialPort {
  id: string;
  label: string;
  name: string;
  handle: string;
  url: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  glow: string;
}

const socialPorts: SocialPort[] = [
  {
    id: "PORT_01",
    label: "GITHUB_DEV",
    name: "GitHub",
    handle: "github.com/kushagra-maheshwari",
    url: "https://github.com/kushagra-maheshwari",
    icon: GithubIcon,
    color: "#ffffff",
    glow: "shadow-[0_0_8px_rgba(255,255,255,0.2)]",
  },
  {
    id: "PORT_02",
    label: "LINKEDIN_NET",
    name: "LinkedIn",
    handle: "linkedin.com/in/kushagra-maheshwari",
    url: "https://linkedin.com/in/kushagra-maheshwari",
    icon: LinkedinIcon,
    color: "#00e5ff",
    glow: "shadow-[0_0_8px_#00e5ff]",
  },
  {
    id: "PORT_03",
    label: "LEETCODE_ALG",
    name: "LeetCode",
    handle: "leetcode.com/kushagra-maheshwari",
    url: "https://leetcode.com/kushagra-maheshwari",
    icon: LeetcodeIcon,
    color: "#ff9f0a",
    glow: "shadow-[0_0_8px_#ff9f0a]",
  },
  {
    id: "PORT_04",
    label: "DIRECT_LINE",
    name: "Email",
    handle: "kushagramaheshwari@gmail.com",
    url: "mailto:kushagramaheshwari@gmail.com",
    icon: Mail,
    color: "#00ff66",
    glow: "shadow-[0_0_8px_#00ff66]",
  },
];

const BlueprintBg = () => (
  <div className="contact-blueprint">
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <defs>
        <pattern id="ct-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="50" y2="0" stroke="#00e5ff" strokeWidth="0.25" opacity="0.4" />
          <line x1="0" y1="0" x2="0" y2="50" stroke="#00e5ff" strokeWidth="0.25" opacity="0.4" />
          <circle cx="25" cy="25" r="1" fill="#00e5ff" opacity="0.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ct-grid)" />
    </svg>
  </div>
);

export const KushagraOSContact: React.FC = () => {
  const [signalStrength, setSignalStrength] = useState(94);

  useEffect(() => {
    const timer = setInterval(() => {
      setSignalStrength(() => Math.floor(92 + Math.random() * 7));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="kushagra-contact">
      {/* Blueprint background */}
      <BlueprintBg />

      {/* Corner screws */}
      <HexScrew className="corner top-left" />
      <HexScrew className="corner top-right" />
      <HexScrew className="corner bottom-left" />
      <HexScrew className="corner bottom-right" />

      {/* Header Strip */}
      <div className="contact-header">
        <div className="logo-status">
          <span className="status-dot green animate-pulse" />
          COM_TRANSCEIVER v2.1
        </div>
        <div className="brand-notch">
          <span className="brand-notch-led active" />
          KUSHAGRA.OS // COM_SYS v2.1
        </div>
        <VentGrill />
      </div>

      {/* Main Row: Signal Terminal + Social Ports Grid */}
      <div className="contact-main flex-grow">
        
        {/* Module 1: Signal Transceiver Terminal */}
        <div className="module-plate signal-terminal-panel">
          <div className="scanlines" />
          <div className="module-label">
            <span>TRANSCEIVER_FEED</span>
            <span>FREQ: 1420.4 MHz</span>
          </div>

          <div className="terminal-display flex-1 flex flex-col justify-between">
            <div className="scanlines" />
            <form 
              action="https://formsubmit.co/kushagra.work11@gmail.com" 
              method="POST" 
              className="flex flex-col gap-2.5 h-full relative z-10"
            >
              {/* FormSubmit config options */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New OS Signal from Portfolio!" />

              <div className="flex flex-col gap-1">
                <span className="text-[7px] text-[#00e5ff] uppercase tracking-wider font-bold">IDENT_NAME //</span>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="Enter your name..." 
                  className="bg-[#050507] border border-[#222] focus:border-[#00e5ff] rounded px-2.5 py-1.5 text-[10px] text-white placeholder-gray-600 outline-none transition-all font-mono"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[7px] text-[#00e5ff] uppercase tracking-wider font-bold">SENDER_EMAIL //</span>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  placeholder="Enter your email..." 
                  className="bg-[#050507] border border-[#222] focus:border-[#00e5ff] rounded px-2.5 py-1.5 text-[10px] text-white placeholder-gray-600 outline-none transition-all font-mono"
                />
              </div>

              <div className="flex flex-col gap-1 flex-1">
                <span className="text-[7px] text-[#00e5ff] uppercase tracking-wider font-bold">TRANSMISSION_DATA //</span>
                <textarea 
                  name="message" 
                  required 
                  placeholder="Write your transmission logs here..." 
                  rows={4}
                  className="bg-[#050507] border border-[#222] focus:border-[#00e5ff] rounded px-2.5 py-1.5 text-[10px] text-white placeholder-gray-600 outline-none transition-all font-mono resize-none flex-1 min-h-[5rem]"
                />
              </div>

              <Keycap 
                type="submit"
                variant="blue" 
                size="rect-sm" 
                className="w-full justify-center cursor-pointer mt-1.5"
              >
                <span className="text-[9px] font-bold tracking-widest uppercase">TRANSMIT_SIGNAL</span>
              </Keycap>
            </form>
          </div>
        </div>

        {/* Module 2: Hardware Ports Grid */}
        <div className="ports-grid">
          {socialPorts.map((port) => {
            const Icon = port.icon;
            return (
              <div key={port.id} className="module-plate port-card flex flex-col justify-between">
                <div className="scanlines" />
                <div className="module-label">
                  <span>{port.id}</span>
                  <span>{port.label}</span>
                </div>

                <div className="port-body flex items-center gap-3 my-2">
                  {/* Skeuomorphic Connection Jack/Socket */}
                  <div className="jack-socket shrink-0 relative flex items-center justify-center">
                    <div className="jack-inner-shadow" />
                    <div className="jack-center flex items-center justify-center" style={{ color: port.color }}>
                      <Icon size={18} className="drop-shadow-[0_0_4px_rgba(0,0,0,0.5)]" />
                    </div>
                  </div>

                  {/* Port description text */}
                  <div className="port-info min-w-0">
                    <div className="port-name text-xs font-bold text-white uppercase tracking-wider">{port.name}</div>
                    <div className="port-handle text-[8px] text-gray-500 font-mono truncate uppercase tracking-tight">{port.handle}</div>
                  </div>
                </div>

                {/* Connect button - keycap style */}
                <a 
                  href={port.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="port-button flex items-center justify-center w-full mt-2"
                >
                  <Keycap 
                    variant={port.name === "Email" ? "silver" : port.name === "LinkedIn" ? "blue" : port.name === "LeetCode" ? "orange" : "dark"} 
                    size="rect-sm" 
                    className="w-full justify-center gap-1.5 cursor-pointer"
                  >
                    <span className="text-[9px] font-bold tracking-widest uppercase">ESTABLISH LINK</span>
                    <ExternalLink size={9} />
                  </Keycap>
                </a>
              </div>
            );
          })}
        </div>

      </div>

      {/* Module 3: Diagnostics & Spectrum Visualizer */}
      <div className="module-plate telemetry-panel mt-1 relative overflow-hidden">
        <div className="scanlines" />
        <div className="module-label flex justify-between w-full">
          <span>MODULE_03 // DIAGNOSTIC_SPECTRUM</span>
          <span>TRANSCEIVER_GRID: NORTH_EAST_BEACON</span>
        </div>

        <div className="telemetry-content flex flex-col md:flex-row gap-4 mt-2">
          {/* Signal Spectrum (Bouncing Equalizer/Spectrum Bars) */}
          <div className="spectrum-container flex-1 bg-[#040406] border border-[rgba(0,229,255,0.08)] rounded-lg p-3 flex flex-col gap-2 relative overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.95)]">
            <span className="panel-sub-label text-[7px] text-[#00e5ff] uppercase font-bold tracking-wider">SPECTRUM_ANALYZER // ACTIVE_FREQ</span>
            <div className="spectrum-bars flex items-end justify-between h-12 p-1 gap-[3px] border-b border-[rgba(0,229,255,0.2)]">
              {Array.from({ length: 30 }).map((_, i) => (
                <div 
                  key={i} 
                  className="spectrum-bar flex-1 bg-gradient-to-t from-[#00ff66] to-[#00e5ff] rounded-t-[1px] h-[10%] shadow-[0_0_4px_rgba(0,229,255,0.4)]" 
                  style={{ 
                    animationDelay: `${i * 0.04}s`,
                    animationDuration: `${0.6 + Math.sin(i * 1.5) * 0.4}s`
                  }} 
                />
              ))}
            </div>
          </div>

          {/* Telemetry Status Grid */}
          <div className="telemetry-grid flex-1 grid grid-cols-3 gap-2">
            <div className="telemetry-cell bg-[#09090b] border border-[#1c1c1e] rounded-md p-2 flex flex-col justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
              <span className="cell-label text-[6px] text-gray-500 uppercase font-bold tracking-wide">SIG_LATENCY</span>
              <span className="cell-value text-[10px] font-bold text-[#00e5ff] mt-0.5">14.28 ms</span>
            </div>
            <div className="telemetry-cell bg-[#09090b] border border-[#1c1c1e] rounded-md p-2 flex flex-col justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
              <span className="cell-label text-[6px] text-gray-500 uppercase font-bold tracking-wide">S/N_RATIO</span>
              <span className="cell-value text-[10px] font-bold text-[#00ff66] mt-0.5">48.2 dB</span>
            </div>
            <div className="telemetry-cell bg-[#09090b] border border-[#1c1c1e] rounded-md p-2 flex flex-col justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
              <span className="cell-label text-[6px] text-gray-500 uppercase font-bold tracking-wide">PACKET_LOSS</span>
              <span className="cell-value text-[10px] font-bold text-[#00ff66] mt-0.5">0.00%</span>
            </div>
            <div className="telemetry-cell bg-[#09090b] border border-[#1c1c1e] rounded-md p-2 flex flex-col justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
              <span className="cell-label text-[6px] text-gray-500 uppercase font-bold tracking-wide">BEACON_STATUS</span>
              <span className="cell-value text-[10px] font-bold text-[#ff9f0a] mt-0.5 animate-pulse">TRANSMIT</span>
            </div>
            <div className="telemetry-cell bg-[#09090b] border border-[#1c1c1e] rounded-md p-2 flex flex-col justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
              <span className="cell-label text-[6px] text-gray-500 uppercase font-bold tracking-wide">SAT_LOCK</span>
              <span className="cell-value text-[10px] font-bold text-[#00e5ff] mt-0.5">12/12</span>
            </div>
            <div className="telemetry-cell bg-[#09090b] border border-[#1c1c1e] rounded-md p-2 flex flex-col justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
              <span className="cell-label text-[6px] text-gray-500 uppercase font-bold tracking-wide">CYPHER_MODE</span>
              <span className="cell-value text-[9px] font-bold text-white opacity-85 mt-0.5 font-mono truncate">AES_GCM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="contact-footer flex justify-between items-center text-[7px] text-gray-600 font-mono tracking-widest uppercase mt-2 border-t border-[#1a1a1c]/80 pt-2">
        <span>STATUS: ACTIVE BEACON</span>
        <span>LOCATION REF: GLOBAL_IN</span>
        <span>COM_CORE v2.1 // OPERATIONAL</span>
      </div>
    </div>
  );
};

export default KushagraOSContact;
