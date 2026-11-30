"use client";

import React, { useState } from "react";
import { IndustrialCase, ScenarioCalculation } from "@/types/symbion";
import { StreamFilter } from "./topology/types";
import { useTopologyDrag } from "./topology/use-topology-drag";
import { TopologyToolbar } from "./topology/topology-toolbar";
import { TopologySvg } from "./topology/topology-svg";
import { JhiriNodes } from "./topology/jhiri-nodes";
import { GadarwaraNodes } from "./topology/gadarwara-nodes";

interface TopologyCanvasProps {
  currentCase: IndustrialCase;
  scenario: ScenarioCalculation;
}

export function TopologyCanvas({ currentCase, scenario }: TopologyCanvasProps) {
  const isJhiri = currentCase.id === "jhiri-cbg";
  const [activeFilter, setActiveFilter] = useState<StreamFilter>("all");
  const {
    containerRef,
    scrollWrapperRef,
    activeSection,
    nodes,
    draggingId,
    resetPositions,
    scrollToSection,
    handlePointerDown,
    handleCanvasMouseDown,
  } = useTopologyDrag(isJhiri);

  return (
    <div className="flex flex-col w-full bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <TopologyToolbar
        alpha={scenario.alpha}
        isJhiri={isJhiri}
        activeSection={activeSection}
        activeFilter={activeFilter}
        onScrollToSection={scrollToSection}
        onFilterChange={setActiveFilter}
        onReset={resetPositions}
      />

      <div
        ref={scrollWrapperRef}
        className="relative w-full overflow-x-auto overflow-y-hidden touch-pan-x scroll-smooth select-none cursor-default"
      >
        <div
          ref={containerRef}
          onMouseDown={handleCanvasMouseDown}
          className="relative min-w-[880px] w-full h-[470px] bg-gradient-to-b from-slate-50/60 to-white overflow-hidden select-none touch-pan-x"
        >
          <svg className="absolute inset-0 w-full h-full opacity-45 pointer-events-none">
            <defs>
              <pattern id="symbion-grid-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.75" fill="#cbd5e1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#symbion-grid-dots)" />
          </svg>

          <TopologySvg
            isJhiri={isJhiri}
            activeFilter={activeFilter}
            nodes={nodes}
            scenario={scenario}
          />

          {isJhiri ? (
            <JhiriNodes
              nodes={nodes}
              draggingId={draggingId}
              scenario={scenario}
              onPointerDown={handlePointerDown}
            />
          ) : (
            <GadarwaraNodes
              nodes={nodes}
              draggingId={draggingId}
              onPointerDown={handlePointerDown}
            />
          )}
        </div>
      </div>

      {/* Footer Legend */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-5 py-2.5 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 gap-2.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-[#1b5e3a] rounded-full" />
            <span>Baseline Supply</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-slate-600 rounded-full" />
            <span>Recovered Gap Inflow (α)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-blue-600 rounded-full" />
            <span>Clean Energy Conversion</span>
          </div>
        </div>
        <div className="font-semibold text-slate-800 self-end sm:self-auto shrink-0">
          Engine: Symbion SYM-R9.4
        </div>
      </div>
    </div>
  );
}
