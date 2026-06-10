"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Bot, Wrench, Globe } from "lucide-react";
import { HexScrew, VentGrill } from "../Shared/HardwareComponents";
import "./KushagraOSHero.css";

/* ============================================================
   KUSHAGRA.OS HERO — Five-Module Identity Core
   ============================================================ */

const statusEntries = [
  "LEARNING AGENTIC AI",
  "BUILDING NEW PRODUCTS",
  "EXPLORING SYSTEM DESIGN",
  "OPEN TO NEW OPPORTUNITIES",
  "IMPROVING PRODUCT THINKING",
];

const missionDirectives = [
  "BUILD PRODUCTS THAT MATTER.",
  "MASTER AI ENGINEERING.",
  "CREATE SCALABLE SYSTEMS.",
  "CONTINUOUSLY LEARN AND BUILD.",
];

const stripData: { 
  label: string; 
  value: string; 
  led: "green" | "cyan" | "amber"; 
  greenValue?: boolean;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { label: "LOCATION", value: "INDIA", led: "cyan", icon: Globe },
  { label: "MODE", value: "BUILDING", led: "amber" },
  { label: "STATUS", value: "ONLINE", led: "green", greenValue: true },
  { label: "AVAILABILITY", value: "OPEN TO WORK", led: "green", greenValue: true },
  { label: "FOCUS", value: "AI + FULL STACK", led: "cyan" },
];

/* ---- Blueprint SVG Background ---- */
const BlueprintBg = () => (
  <div className="hero-blueprint">
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <defs>
        <pattern id="bp-grid" width="60" height="60" patternUnits="userSpaceOnUse">
          {/* Grid lines */}
          <line x1="0" y1="0" x2="60" y2="0" stroke="#00e5ff" strokeWidth="0.3" />
          <line x1="0" y1="0" x2="0" y2="60" stroke="#00e5ff" strokeWidth="0.3" />
          {/* Sub-grid */}
          <line x1="30" y1="0" x2="30" y2="60" stroke="#00e5ff" strokeWidth="0.15" strokeDasharray="2 4" />
          <line x1="0" y1="30" x2="60" y2="30" stroke="#00e5ff" strokeWidth="0.15" strokeDasharray="2 4" />
          {/* Corner nodes */}
          <circle cx="0" cy="0" r="1.5" fill="#00e5ff" opacity="0.4" />
          <circle cx="60" cy="0" r="1" fill="#00e5ff" opacity="0.3" />
          <circle cx="0" cy="60" r="1" fill="#00e5ff" opacity="0.3" />
          <circle cx="60" cy="60" r="1.5" fill="#00e5ff" opacity="0.4" />
          {/* Connection paths */}
          <line x1="0" y1="0" x2="15" y2="15" stroke="#00e5ff" strokeWidth="0.2" opacity="0.3" />
          <line x1="60" y1="60" x2="45" y2="45" stroke="#00e5ff" strokeWidth="0.2" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bp-grid)" />
    </svg>
  </div>
);

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
const KushagraOSHero: React.FC = () => {
  /* Current Status rotation */
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statusEntries.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="kushagra-hero">
      {/* Blueprint background */}
      <BlueprintBg />

      {/* Corner screws */}
      <HexScrew className="corner top-left" />
      <HexScrew className="corner top-right" />
      <HexScrew className="corner bottom-left" />
      <HexScrew className="corner bottom-right" />

      {/* ---- HEADER STRIP ---- */}
      <div className="hero-header">
        <div className="logo-status">
          <span className="status-dot" />
          CORE_PROCESSOR v3.1
        </div>
        <div className="brand-notch">
          <span className="brand-notch-led" />
          KUSHAGRA.OS // CORE_SYS v3.1
        </div>
        <VentGrill />
      </div>

      {/* ---- ROW 1: Profile Core + Engineering Manifesto ---- */}
      <div className="hero-row">
        {/* MODULE 01 — PROFILE CORE */}
        <div className="module-plate profile-core">
          <div className="scanlines" />
          <div className="module-label">
            <span>PROFILE_CORE</span>
            <span>SYS_DET_01</span>
          </div>

          {/* Triple-ring portrait mount */}
          <div className="portrait-mount">
            <div className="portrait-ring-outer" />
            <div className="portrait-glow-ring" />
            <div className="portrait-ring-mid">
              <div className="portrait-well">
                <img src="/kushagra.png" alt="Kushagra Maheshwari" />
              </div>
            </div>
          </div>

          {/* Status LED */}
          <div className="profile-led">
            <span className="profile-led-dot" />
            ACTIVE
          </div>

          {/* Readouts */}
          <div className="profile-reads">
            <div className="profile-read-row">
              <span className="lbl">ID:</span>
              <span className="val">KUSHAGRA_01</span>
            </div>
            <div className="profile-read-row">
              <span className="lbl">STATUS:</span>
              <span className="val online">
                <span className="online-dot" />
                ONLINE
              </span>
            </div>
          </div>
        </div>

        {/* MODULE 02 — ENGINEERING MANIFESTO */}
        <div className="module-plate manifesto-module">
          <div className="scanlines" />
          <div className="module-label">
            <span>OLED_MANIFESTO</span>
            <span>DSP-02</span>
          </div>

          <div className="manifesto-oled">
            <div className="scanlines" />
            <h1 className="manifesto-title">
              I BUILD SYSTEMS,<br />
              NOT JUST WEBSITES.
            </h1>
            <div className="manifesto-roles flex flex-wrap gap-2">
              <span className="manifesto-role-tag flex items-center gap-1.5 font-bold">
                <Zap size={10} className="text-[#00e5ff] shrink-0" />
                <span>FULL STACK ENGINEER</span>
              </span>
              <span className="manifesto-role-tag flex items-center gap-1.5 font-bold">
                <Bot size={10} className="text-[#00e5ff] shrink-0" />
                <span>AI BUILDER</span>
              </span>
              <span className="manifesto-role-tag flex items-center gap-1.5 font-bold">
                <Wrench size={10} className="text-[#00e5ff] shrink-0" />
                <span>PRODUCT THINKER</span>
              </span>
            </div>
            <p className="manifesto-body">
              Focused on building intelligent software, scalable systems, and products that solve meaningful real-world problems.
            </p>
          </div>
        </div>
      </div>

      {/* ---- ROW 2: Mission Objective + Current Status ---- */}
      <div className="hero-row">
        {/* MODULE 03 — MISSION OBJECTIVE */}
        <div className="module-plate mission-module">
          <div className="scanlines" />
          <div className="module-label">
            <span>CMD_DIRECTIVE</span>
            <span>OBJ-03</span>
          </div>

          <div className="mission-terminal">
            <div className="scanlines" />
            <div className="module-label" style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#00e5ff', fontSize: '0.55rem' }}>MISSION_OBJECTIVE</span>
              <VentGrill />
            </div>
            <div className="mission-directive">
              {missionDirectives.map((line, i) => (
                <div key={i} className="mission-line">
                  <span className="prefix">▸</span>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MODULE 04 — CURRENT STATUS */}
        <div className="module-plate status-module">
          <div className="scanlines" />
          <div className="module-label">
            <span>STATUS_FEED</span>
            <span>ACT-04</span>
          </div>

          <div className="status-display">
            <div className="scanlines" />
            <div className="status-title">CURRENT_STATUS</div>
            <div className="status-value-area">
              <motion.span
                key={statusIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="status-text"
              >
                {statusEntries[statusIndex]}
                <span className="terminal-cursor" />
              </motion.span>
            </div>
            <div className="status-footer">
              <span className="status-activity-led" />
              SAMPLING... OK
            </div>
          </div>
        </div>
      </div>

      {/* ---- MODULE 05 — SYSTEM STATUS STRIP ---- */}
      <div className="system-strip">
        {stripData.map((item, i) => {
          const IconComponent = item.icon;
          return (
            <div key={i} className="strip-cell">
              <span className={`strip-led ${item.led}`} />
              <span className="strip-label">{item.label}</span>
              <span className="strip-dots" />
              <span className={`strip-value ${item.greenValue ? "green" : ""} flex items-center gap-1`}>
                {IconComponent && <IconComponent size={10} className="text-[#00e5ff] shrink-0" />}
                <span>{item.value}</span>
              </span>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default KushagraOSHero;
