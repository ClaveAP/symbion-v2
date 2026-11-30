"use client";

import React from "react";
import { Activity, Move, RotateCcw } from "lucide-react";
import { CanvasSection, StreamFilter } from "./types";

interface TopologyToolbarProps {
  alpha: number;
  isJhiri: boolean;
  activeSection: CanvasSection;
  activeFilter: StreamFilter;
  onScrollToSection: (section: CanvasSection) => void;
  onFilterChange: (filter: StreamFilter) => void;
  onReset: () => void;
}

export function TopologyToolbar({
  alpha,
  isJhiri,
  activeSection,
  activeFilter,
  onScrollToSection,
  onFilterChange,
  onReset,
}: TopologyToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="p-1.5 rounded-lg bg-slate-100 text-[#1b5e3a] shrink-0">
          <Activity className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[14px] font-semibold text-slate-900 leading-none">
              Circular Material &amp; Energy Topology Flow
            </h3>
            <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-medium shrink-0 whitespace-nowrap">
              α = {(alpha * 100).toFixed(0)}% Sync
            </span>
          </div>
          <p className="text-[11.5px] text-slate-500 mt-1 flex items-center gap-1.5 truncate">
            <Move className="w-3 h-3 text-slate-400 shrink-0" />
            <span>Interactive network: <strong>Click and drag any node</strong>.</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <div className="flex xl:hidden items-center gap-1 bg-slate-200/80 p-0.5 rounded-lg text-[10.5px] font-semibold">
          {(["inputs", "hub", "outputs"] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => onScrollToSection(sec)}
              className={`px-2 py-1 rounded transition-all cursor-pointer capitalize ${
                activeSection === sec ? "bg-white text-[#1b5e3a] shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        <div className="flex items-center p-0.5 rounded-lg bg-slate-200/70 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => onFilterChange("all")}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
              activeFilter === "all" ? "bg-white text-slate-900 font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All ({isJhiri ? "4" : "2"})
          </button>
          <button
            type="button"
            onClick={() => onFilterChange("feedstock")}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
              activeFilter === "feedstock" ? "bg-white text-slate-900 font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Feedstocks
          </button>
          <button
            type="button"
            onClick={() => onFilterChange("outputs")}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
              activeFilter === "outputs" ? "bg-white text-slate-900 font-semibold shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Products
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          title="Reset to default balanced positions"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </div>
  );
}
