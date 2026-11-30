"use client";

import React from "react";
import { GripHorizontal } from "lucide-react";
import { NodePosition } from "./types";

interface SymbiosisNodesProps {
  nodes: Record<string, NodePosition>;
  draggingId: string | null;
  onPointerDown: (id: string, e: React.PointerEvent) => void;
}

interface NodeCardConfig {
  id: string;
  tag: string;
  title: string;
  metricLeft: string;
  metricRight: string;
  tagClass: string;
  dotClass: string;
  dragRingClass: string;
  metricClass: string;
}

const NODE_CARDS: NodeCardConfig[] = [
  {
    id: "municipal",
    tag: "CORE FEEDSTOCK",
    title: "Ranchi Municipal Core",
    metricLeft: "Wet Organic",
    metricRight: "80.0 t/day",
    tagClass: "text-[#1b5e3a]",
    dotClass: "bg-[#1b5e3a]",
    dragRingClass: "ring-[#1b5e3a]/40 border-[#1b5e3a]",
    metricClass: "bg-slate-50 text-slate-800 border-slate-200",
  },
  {
    id: "mandi",
    tag: "SECONDARY SINK",
    title: "Pandra Wholesale Mandi",
    metricLeft: "Agri Residue",
    metricRight: "+52.5 t/day",
    tagClass: "text-amber-700",
    dotClass: "bg-amber-500",
    dragRingClass: "ring-amber-500/40 border-amber-500",
    metricClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    id: "biomass",
    tag: "CO-FEEDSTOCK",
    title: "Agro Biomass Sinks",
    metricLeft: "Crop Straw",
    metricRight: "15 t/day",
    tagClass: "text-slate-700",
    dotClass: "bg-slate-600",
    dragRingClass: "ring-slate-500/40 border-slate-500",
    metricClass: "bg-slate-50 text-slate-700 border-slate-200",
  },
  {
    id: "cbgPlant",
    tag: "BIO-REFINERY ANCHOR",
    title: "GAIL Jhiri CBG Plant",
    metricLeft: "150 t/d Cap",
    metricRight: "88.3% Util",
    tagClass: "text-[#1b5e3a]",
    dotClass: "bg-[#1b5e3a]",
    dragRingClass: "ring-[#1b5e3a]/40 border-[#1b5e3a]",
    metricClass: "bg-[#1b5e3a] text-white border-[#1b5e3a]",
  },
  {
    id: "cgd",
    tag: "ENERGY OFF-TAKE",
    title: "Ranchi CGD City Grid",
    metricLeft: "CBG Injection",
    metricRight: "1,650 t/yr",
    tagClass: "text-sky-700",
    dotClass: "bg-sky-600",
    dragRingClass: "ring-sky-500/40 border-sky-500",
    metricClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
  {
    id: "fom",
    tag: "SOIL NUTRIENT",
    title: "Commercial FOM Farms",
    metricLeft: "Bio-Manure",
    metricRight: "8,250 t/yr",
    tagClass: "text-slate-700",
    dotClass: "bg-slate-600",
    dragRingClass: "ring-slate-500/40 border-slate-500",
    metricClass: "bg-slate-50 text-slate-800 border-slate-200",
  },
];

export function SymbiosisNodes({
  nodes,
  draggingId,
  onPointerDown,
}: SymbiosisNodesProps) {
  return (
    <>
      {NODE_CARDS.map((card) => {
        const pos = nodes[card.id];
        const isDragging = draggingId === card.id;

        return (
          <div
            key={card.id}
            data-draggable-node="true"
            style={{
              transform: `translate3d(${pos?.x ?? 14}px, ${pos?.y ?? 16}px, 0)`,
              width: pos?.w ?? 175,
            }}
            onPointerDown={(e) => onPointerDown(card.id, e)}
            className={`absolute top-0 left-0 bg-white rounded-xl border p-2.5 shadow-xs transition-shadow cursor-grab active:cursor-grabbing z-20 touch-none select-none ${
              isDragging
                ? `shadow-lg ring-2 ${card.dragRingClass} scale-[1.02]`
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className={`text-[9px] uppercase font-bold ${card.tagClass} flex items-center gap-1 whitespace-nowrap`}
              >
                <GripHorizontal className="w-3 h-3 text-slate-400 shrink-0" />
                {card.tag}
              </span>
              <span className={`w-1.5 h-1.5 rounded-full ${card.dotClass} shrink-0`} />
            </div>
            <div className="text-[11.5px] font-bold text-slate-900 leading-tight truncate">
              {card.title}
            </div>
            <div
              className={`mt-1 flex items-center justify-between text-[9.5px] px-1.5 py-0.5 rounded font-semibold border whitespace-nowrap ${card.metricClass}`}
            >
              <span>{card.metricLeft}</span>
              <span>{card.metricRight}</span>
            </div>
          </div>
        );
      })}
    </>
  );
}
