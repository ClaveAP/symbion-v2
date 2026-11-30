"use client";

import React from "react";
import { AlertTriangle, GripHorizontal } from "lucide-react";
import { NodePosition } from "./types";

interface GadarwaraNodesProps {
  nodes: Record<string, NodePosition>;
  draggingId: string | null;
  onPointerDown: (id: string, e: React.PointerEvent) => void;
}

export function GadarwaraNodes({ nodes, draggingId, onPointerDown }: GadarwaraNodesProps) {
  return (
    <>
      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.ntpc?.x ?? 24}px, ${nodes.ntpc?.y ?? 155}px, 0)`, width: nodes.ntpc?.w ?? 260 }}
        onPointerDown={(e) => onPointerDown("ntpc", e)}
        className={`absolute top-0 left-0 p-4 rounded-xl border-2 bg-white shadow-md cursor-grab active:cursor-grabbing z-30 touch-none select-none ${
          draggingId === "ntpc" ? "shadow-xl ring-2 ring-slate-400 border-slate-700" : "border-slate-300 hover:border-slate-400"
        }`}
      >
        <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 inline-flex items-center gap-1">
          <GripHorizontal className="w-3 h-3" />
          Surplus Emitter
        </span>
        <h4 className="text-[14px] font-semibold text-slate-900 mt-1.5 leading-snug">
          NTPC Gadarwara STPS
        </h4>
        <p className="text-[11px] text-slate-500">Ultra-Supercritical Coal Station</p>
        <div className="mt-3 pt-2 border-t border-slate-100 text-[12px] flex items-center justify-between tabular-nums">
          <span className="text-slate-500">Total Generation:</span>
          <span className="font-semibold text-slate-900">1,685,000 t/yr</span>
        </div>
      </div>

      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.cement?.x ?? 690}px, ${nodes.cement?.y ?? 40}px, 0)`, width: nodes.cement?.w ?? 260 }}
        onPointerDown={(e) => onPointerDown("cement", e)}
        className={`absolute top-0 left-0 p-3.5 rounded-xl border bg-white shadow-xs cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
          draggingId === "cement" ? "shadow-lg ring-2 ring-sky-400 border-sky-400" : "border-sky-300 hover:border-sky-400"
        }`}
      >
        <span className="text-[10.5px] font-semibold text-sky-700 flex items-center gap-1 mb-1">
          <GripHorizontal className="w-3 h-3" />
          Active Utilization (38%)
        </span>
        <h5 className="text-[13px] font-semibold text-slate-900">
          PPC Cement &amp; Brick Industry
        </h5>
        <div className="mt-2.5 pt-1.5 border-t border-sky-100 text-[11.5px] flex justify-between tabular-nums">
          <span className="text-slate-500">Absorbed Volume:</span>
          <span className="font-semibold text-sky-800">634,300 t/yr</span>
        </div>
      </div>

      <div
        data-draggable-node="true"
        style={{ transform: `translate3d(${nodes.surplus?.x ?? 690}px, ${nodes.surplus?.y ?? 265}px, 0)`, width: nodes.surplus?.w ?? 260 }}
        onPointerDown={(e) => onPointerDown("surplus", e)}
        className={`absolute top-0 left-0 p-3.5 rounded-xl border bg-white shadow-xs cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
          draggingId === "surplus" ? "shadow-lg ring-2 ring-rose-400 border-rose-400" : "border-rose-300 hover:border-rose-400"
        }`}
      >
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1 text-rose-700 text-[10.5px] font-semibold">
            <GripHorizontal className="w-3 h-3" />
            <span>Unutilized Surplus (62%)</span>
          </div>
          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
        </div>
        <h5 className="text-[13px] font-semibold text-rose-950">Ash Pond Overflow Risk</h5>
        <div className="mt-2.5 pt-1.5 border-t border-rose-100 text-[11.5px] flex justify-between tabular-nums">
          <span className="text-rose-800">Surplus Balance:</span>
          <span className="font-semibold text-rose-900">1,050,700 t/yr</span>
        </div>
      </div>
    </>
  );
}
