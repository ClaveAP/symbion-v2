"use client";

import React from "react";
import { ScenarioCalculation } from "@/types/symbion";
import { GripHorizontal, ShieldCheck } from "lucide-react";
import { NodePosition } from "./types";

interface JhiriNodesProps {
  nodes: Record<string, NodePosition>;
  draggingId: string | null;
  scenario: ScenarioCalculation;
  onPointerDown: (id: string, e: React.PointerEvent) => void;
}

export function JhiriNodes({ nodes, draggingId, scenario, onPointerDown }: JhiriNodesProps) {
  return (
    <>
      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.muni?.x ?? 24}px, ${nodes.muni?.y ?? 35}px, 0)`, width: nodes.muni?.w ?? 220 }}
        onPointerDown={(e) => onPointerDown("muni", e)}
        className={`absolute top-0 left-0 p-3.5 rounded-xl border bg-white shadow-xs transition-shadow cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
          draggingId === "muni" ? "shadow-lg ring-2 ring-[#1b5e3a]/30 border-[#1b5e3a]" : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10.5px] font-semibold text-slate-500 flex items-center gap-1">
            <GripHorizontal className="w-3 h-3 text-slate-400" />
            Feedstock Node 01
          </span>
          <span className="w-2 h-2 rounded-full bg-[#1b5e3a]" />
        </div>
        <h5 className="text-[13px] font-semibold text-slate-900 leading-tight">Municipal Wet Waste</h5>
        <p className="text-[11px] text-slate-500 mt-0.5">Ranchi Urban Core Collection</p>
        <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11.5px] tabular-nums">
          <span className="text-slate-500">Initial Supply:</span>
          <span className="font-semibold text-slate-900">80.0 t/d</span>
        </div>
      </div>

      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.agri?.x ?? 24}px, ${nodes.agri?.y ?? 280}px, 0)`, width: nodes.agri?.w ?? 220 }}
        onPointerDown={(e) => onPointerDown("agri", e)}
        className={`absolute top-0 left-0 p-3.5 rounded-xl border bg-white shadow-xs transition-shadow cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
          draggingId === "agri" ? "shadow-lg ring-2 ring-[#1b5e3a]/30 border-[#1b5e3a]" : "border-slate-300 hover:border-slate-400"
        }`}
      >
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10.5px] font-semibold text-[#1b5e3a] flex items-center gap-1">
            <GripHorizontal className="w-3 h-3 text-[#1b5e3a]" />
            Gap Recovery Node
          </span>
          <span className="w-2 h-2 rounded-full bg-[#1b5e3a] shrink-0" />
        </div>
        <h5 className="text-[13px] font-semibold text-slate-900 leading-tight">Agri-Wholesale Mandi Waste</h5>
        <p className="text-[11px] text-slate-500 mt-0.5">Secondary Organic Streams</p>
        <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11.5px] tabular-nums">
          <span className="text-slate-600">Additional Inflow:</span>
          <span className="font-bold text-[#1b5e3a]">+{scenario.additionalSupplyPerDay} t/d</span>
        </div>
      </div>

      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.hub?.x ?? 370}px, ${nodes.hub?.y ?? 135}px, 0)`, width: nodes.hub?.w ?? 250 }}
        onPointerDown={(e) => onPointerDown("hub", e)}
        className={`absolute top-0 left-0 p-4 rounded-xl border-2 bg-white shadow-md transition-shadow cursor-grab active:cursor-grabbing z-30 touch-none select-none ${
          draggingId === "hub" ? "shadow-xl ring-2 ring-[#1b5e3a]/30 border-[#1b5e3a]" : "border-[#1b5e3a]/40 hover:border-[#1b5e3a]"
        }`}
      >
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#1b5e3a] flex items-center gap-1">
            <GripHorizontal className="w-3 h-3" />
            Central Hub
          </span>
          <ShieldCheck className="w-4 h-4 text-[#1b5e3a]" />
        </div>
        <h4 className="text-[14px] font-semibold text-slate-900 leading-snug">GAIL CBG Facility, Jhiri</h4>
        <p className="text-[11px] text-slate-500">CSTR Anaerobic Digestion</p>

        <div className="mt-2.5 space-y-1 pt-2 border-t border-slate-100 text-[11.5px] tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Design Capacity:</span>
            <span className="font-semibold text-slate-900">150.0 t/d</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Active Intake:</span>
            <span className="font-semibold text-[#1b5e3a]">{scenario.totalInputPerDay} t/d</span>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-dashed border-slate-200">
            <span className="text-slate-500">Utilization:</span>
            <span className="font-bold text-[#1b5e3a]">{scenario.utilizationPct}%</span>
          </div>
          {scenario.gapRemainingPerDay > 0 && (
            <div className="flex items-center justify-between text-amber-700 font-semibold pt-0.5">
              <span>Gap Remaining:</span>
              <span>{scenario.gapRemainingPerDay} t/d</span>
            </div>
          )}
        </div>
      </div>

      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.cbg?.x ?? 740}px, ${nodes.cbg?.y ?? 35}px, 0)`, width: nodes.cbg?.w ?? 230 }}
        onPointerDown={(e) => onPointerDown("cbg", e)}
        className={`absolute top-0 left-0 p-3.5 rounded-xl border bg-white shadow-xs transition-shadow cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
          draggingId === "cbg" ? "shadow-lg ring-2 ring-blue-500/40 border-blue-400" : "border-blue-200 hover:border-blue-300"
        }`}
      >
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10.5px] font-semibold text-blue-700 flex items-center gap-1">
            <GripHorizontal className="w-3 h-3 text-blue-400" />
            Product Sink 01
          </span>
          <span className="w-2 h-2 rounded-full bg-blue-600" />
        </div>
        <h5 className="text-[13px] font-semibold text-slate-900 leading-tight">CNG Grid &amp; Transport Fuel</h5>
        <p className="text-[11px] text-slate-500 mt-0.5">Displacing Fossil Natural Gas</p>
        <div className="mt-2 pt-1.5 border-t border-blue-100 flex items-center justify-between text-[11.5px] tabular-nums">
          <span className="text-slate-500">Annual Yield:</span>
          <span className="font-semibold text-blue-700">{scenario.cbgProductionTonsYear} t/yr</span>
        </div>
      </div>

      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.fom?.x ?? 740}px, ${nodes.fom?.y ?? 280}px, 0)`, width: nodes.fom?.w ?? 230 }}
        onPointerDown={(e) => onPointerDown("fom", e)}
        className={`absolute top-0 left-0 p-3.5 rounded-xl border bg-white shadow-xs transition-shadow cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
          draggingId === "fom" ? "shadow-lg ring-2 ring-[#1b5e3a]/30 border-[#1b5e3a]" : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10.5px] font-semibold text-[#1b5e3a] flex items-center gap-1">
            <GripHorizontal className="w-3 h-3 text-slate-400" />
            Product Sink 02
          </span>
          <span className="w-2 h-2 rounded-full bg-[#1b5e3a]" />
        </div>
        <h5 className="text-[13px] font-semibold text-slate-900 leading-tight">Bio-Fertilizer (FOM) Sink</h5>
        <p className="text-[11px] text-slate-500 mt-0.5">Regional Organic Farming Soil</p>
        <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11.5px] tabular-nums">
          <span className="text-slate-500">Annual Yield:</span>
          <span className="font-semibold text-[#1b5e3a]">{scenario.fomProductionTonsYear} t/yr</span>
        </div>
      </div>
    </>
  );
}
