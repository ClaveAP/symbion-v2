"use client";

import React from "react";
import { Building2, Lock, Mail } from "lucide-react";
import { RESEARCH_AUTHORS } from "./data";

interface PaperHeaderProps {
  onRequestAccess: () => void;
}

export function PaperHeader({ onRequestAccess }: PaperHeaderProps) {
  return (
    <div className="p-6 rounded-xl bg-slate-900 text-white border border-slate-800 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#1b5e3a] text-white whitespace-nowrap shrink-0">
            I-SINERGIE Malaysia 2026
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/10 text-slate-200 border border-white/15 whitespace-nowrap shrink-0">
            International Competition
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-amber-400/10 text-amber-300 border border-amber-400/20 whitespace-nowrap shrink-0">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Private Manuscript</span>
          </span>
          <button
            type="button"
            onClick={onRequestAccess}
            className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[12px] font-semibold border border-white/20 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Mail className="w-3.5 h-3.5 text-slate-200" />
            <span>Request Paper Access</span>
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <h1 className="text-[20px] md:text-[24px] font-semibold text-white tracking-tight leading-snug">
          Symbion: AI-Driven Decision Support for Resilient Industrial Symbiosis
        </h1>
        <p className="text-[14px] text-slate-300 italic">
          Enabling Eco-Industrial Park Transformation Through Ecosystem Simulation
        </p>
      </div>

      <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12px] text-slate-300">
          <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="font-semibold text-white">IPB University, Indonesia</span>
          <span className="text-slate-600">•</span>
          <span>Department of Industrial Systems Engineering</span>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px]">
          {RESEARCH_AUTHORS.map((author) => (
            <span
              key={author.email}
              className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 whitespace-nowrap"
              title={`${author.role} (${author.email})`}
            >
              {author.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
