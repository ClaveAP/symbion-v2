"use client";

import React from "react";
import { useSymbion } from "@/context/symbion-context";
import { TopologyCanvas } from "@/components/interactive/topology-canvas";
import { NodeRegistryTable } from "@/components/topology/node-registry-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Move } from "lucide-react";

export default function TopologyPage() {
  const { currentCase, scenario, isJhiri, selectedAlpha } = useSymbion();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200/80 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[24px] sm:text-[28px] font-semibold text-slate-900 tracking-tight leading-tight">
              Material Flow Topology
            </h1>
            <StatusBadge type={isJhiri ? "INPUT_DEFICIT" : "OUTPUT_SURPLUS"} />
          </div>
          <p className="text-[13.5px] text-slate-500 mt-1.5 max-w-2xl">
            Interactive bipartite network mapping feedstock sources, core digestion hub, and secondary byproduct sinks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[12px] shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-medium border border-slate-200 whitespace-nowrap">
            <Move className="w-3.5 h-3.5 text-[#1b5e3a]" />
            <span>Draggable nodes</span>
          </span>
          <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white text-[#1b5e3a] font-semibold border border-slate-200 whitespace-nowrap">
            Mass balance: 100%
          </span>
        </div>
      </div>

      <TopologyCanvas currentCase={currentCase} scenario={scenario} />

      <NodeRegistryTable
        isJhiri={isJhiri}
        scenario={scenario}
        selectedAlpha={selectedAlpha}
      />
    </div>
  );
}
