"use client";

import React, { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useSymbion } from "@/context/symbion-context";
import { formatCurrency } from "@/lib/currency";
import {
  Network,
  AlertTriangle,
  Rocket,
  ArrowRight,
  RotateCcw,
  Move,
} from "lucide-react";
import { StreamTab } from "./symbiosis-grid/types";
import { useSymbiosisDrag } from "./symbiosis-grid/use-symbiosis-drag";
import { SymbiosisSvg } from "./symbiosis-grid/symbiosis-svg";
import { SymbiosisNodes } from "./symbiosis-grid/symbiosis-nodes";
import { BlueprintPanel } from "./symbiosis-grid/blueprint-panel";

export function ExecutiveSymbiosisGrid() {
  const { currency, scenario, currentCase } = useSymbion();
  const [activeStreamTab, setActiveStreamTab] = useState<StreamTab>("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const {
    containerRef,
    scrollWrapperRef,
    nodes,
    draggingId,
    scrollToSide,
    resetPositions,
    handlePointerDown,
    handleCanvasMouseDown,
    createPath,
  } = useSymbiosisDrag(showToast);

  const handleApplyCooperation = () => {
    if (typeof window !== "undefined") {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#1b5e3a", "#64748b", "#0f172a"],
      });
    }
    showToast("Partnership agreement submitted to Ranchi Municipal & GAIL authority!");
  };

  const formattedGrossValue = formatCurrency(
    scenario.grossValue[currency],
    currency,
    true
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1b5e3a] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-[12.5px] border border-slate-700 animate-slideUp">
          <Rocket className="w-4 h-4 text-white shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* LEFT COLUMN: MATERIAL FLOW & SYMBIOSIS TOPOLOGY PREVIEW */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
        {/* Toolbar Header */}
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 bg-slate-50 border-b border-slate-200 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Network className="w-4 h-4 text-[#1b5e3a] shrink-0" />
            <h3 className="text-[13.5px] sm:text-[14px] font-bold text-slate-900 tracking-tight truncate">
              Material Flow & Distribution Network
            </h3>
            <span className="text-[10.5px] px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 font-semibold whitespace-nowrap shrink-0">
              {currentCase.location.split(",")[0]}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span className="text-[10px] text-slate-400 flex items-center gap-1 sm:hidden whitespace-nowrap">
              <Move className="w-3 h-3" />
              Swipe ↔
            </span>
            <span className="text-[10.5px] text-slate-400 hidden xl:flex items-center gap-1 whitespace-nowrap">
              <Move className="w-3 h-3" />
              Drag nodes
            </span>

            {/* Filter Tabs */}
            <div className="flex items-center gap-0.5 bg-slate-200/80 p-0.5 rounded-lg text-[10.5px] font-semibold">
              {(
                [
                  { id: "all", label: "All (5)" },
                  { id: "material", label: "Material (3)" },
                  { id: "energy", label: "Energy (2)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveStreamTab(tab.id)}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                    activeStreamTab === tab.id
                      ? "bg-white text-slate-900 font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Mobile Quick Jump */}
            <div className="flex sm:hidden items-center gap-1 bg-slate-200/80 p-0.5 rounded-lg text-[10px] font-semibold">
              <button
                type="button"
                onClick={() => scrollToSide("left")}
                className="px-1.5 py-0.5 rounded bg-white text-slate-700 shadow-xs border border-slate-200 cursor-pointer"
              >
                Inputs
              </button>
              <button
                type="button"
                onClick={() => scrollToSide("right")}
                className="px-1.5 py-0.5 rounded bg-white text-slate-700 shadow-xs border border-slate-200 cursor-pointer"
              >
                Off-takers
              </button>
            </div>

            <button
              type="button"
              onClick={resetPositions}
              title="Reset node positions to default layout"
              className="flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3 text-slate-500" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Opportunity Alert Banner */}
        <div className="mx-3 sm:mx-4 mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11.5px] gap-2">
          <div className="flex items-start sm:items-center gap-2 text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>70.0 t/d Wet Waste Deficit</strong> (53.33% utilization) → Solution:{" "}
              <strong>Mandi Organic Waste Integration</strong>
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-amber-200 text-amber-900 text-[10px] font-bold whitespace-nowrap shrink-0 self-end sm:self-auto">
            GAP CLOSURE
          </span>
        </div>

        {/* Canvas Viewport */}
        <div
          ref={scrollWrapperRef}
          className="relative w-full overflow-x-auto overflow-y-hidden touch-pan-x scroll-smooth select-none cursor-default"
        >
          <div
            ref={containerRef}
            onMouseDown={handleCanvasMouseDown}
            className="relative min-w-[500px] sm:min-w-0 w-full h-[370px] bg-[#f8fafc] overflow-hidden select-none touch-pan-x"
          >
            <SymbiosisSvg activeStreamTab={activeStreamTab} createPath={createPath} />
            <SymbiosisNodes
              nodes={nodes}
              draggingId={draggingId}
              onPointerDown={handlePointerDown}
            />
          </div>
        </div>

        {/* Legend Footer */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2.5 h-0.5 bg-[#1b5e3a] inline-block" /> Baseline (80 t/d)
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2.5 h-0.5 bg-amber-600 inline-block" /> Mandi (+52.5 t/d)
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2.5 h-0.5 bg-sky-600 inline-block" /> CBG Energy
            </span>
          </div>
          <Link
            href="/topology"
            className="text-[#1b5e3a] hover:underline font-semibold flex items-center gap-1 whitespace-nowrap"
          >
            <span>Open Full Topology</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* RIGHT COLUMN: VALUE RECOVERY BLUEPRINT */}
      <BlueprintPanel
        formattedGrossValue={formattedGrossValue}
        onRecalculate={() =>
          showToast("Recalculating thermodynamic mass balance for Jhiri...")
        }
        onApplyCooperation={handleApplyCooperation}
      />
    </div>
  );
}
