"use client";

import React from "react";
import { StreamTab } from "./types";

interface SymbiosisSvgProps {
  activeStreamTab: StreamTab;
  createPath: (sourceId: string, targetId: string) => { d: string; labelX: number; labelY: number };
}

interface StreamConfig {
  key: string;
  source: string;
  target: string;
  category: "material" | "energy";
  stroke: string;
  strokeWidth: string;
  dashed?: boolean;
  marker: string;
  label: string;
  labelW: number;
  fill: string;
  border: string;
  textColor: string;
}

const STREAMS: StreamConfig[] = [
  {
    key: "stream-1",
    source: "municipal",
    target: "cbgPlant",
    category: "material",
    stroke: "#1b5e3a",
    strokeWidth: "2.5",
    marker: "url(#marker-arrow-green)",
    label: "Baseline: 80 t/d",
    labelW: 104,
    fill: "#f8fafc",
    border: "#cbd5e1",
    textColor: "#1b5e3a",
  },
  {
    key: "stream-2",
    source: "mandi",
    target: "cbgPlant",
    category: "material",
    stroke: "#d97706",
    strokeWidth: "2.5",
    dashed: true,
    marker: "url(#marker-arrow-amber)",
    label: "+52.5 t/d (Mandi)",
    labelW: 116,
    fill: "#fffbeb",
    border: "#fcd34d",
    textColor: "#b45309",
  },
  {
    key: "stream-3",
    source: "biomass",
    target: "cbgPlant",
    category: "material",
    stroke: "#475569",
    strokeWidth: "2",
    marker: "url(#marker-arrow-slate)",
    label: "Straw 15 t/d",
    labelW: 104,
    fill: "#f8fafc",
    border: "#cbd5e1",
    textColor: "#334155",
  },
  {
    key: "stream-4",
    source: "cbgPlant",
    target: "cgd",
    category: "energy",
    stroke: "#0284c7",
    strokeWidth: "2.5",
    marker: "url(#marker-arrow-sky)",
    label: "1,650 t/yr CBG",
    labelW: 110,
    fill: "#f0f9ff",
    border: "#bae6fd",
    textColor: "#0369a1",
  },
  {
    key: "stream-5",
    source: "cbgPlant",
    target: "fom",
    category: "material",
    stroke: "#1b5e3a",
    strokeWidth: "2",
    marker: "url(#marker-arrow-green)",
    label: "8,250 t/yr FOM",
    labelW: 110,
    fill: "#f8fafc",
    border: "#cbd5e1",
    textColor: "#1b5e3a",
  },
];

export function SymbiosisSvg({ activeStreamTab, createPath }: SymbiosisSvgProps) {
  return (
    <>
      <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none">
        <defs>
          <pattern id="symb-grid-exec" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.75" fill="#cbd5e1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#symb-grid-exec)" />
      </svg>

      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <defs>
          <marker
            id="marker-arrow-green"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1b5e3a" />
          </marker>
          <marker
            id="marker-arrow-amber"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#d97706" />
          </marker>
          <marker
            id="marker-arrow-sky"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
          </marker>
          <marker
            id="marker-arrow-slate"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" />
          </marker>
        </defs>

        {STREAMS.filter(
          (s) => activeStreamTab === "all" || activeStreamTab === s.category
        ).map((s) => {
          const p = createPath(s.source, s.target);
          return (
            <g key={s.key}>
              <path
                d={p.d}
                fill="none"
                stroke={s.stroke}
                strokeWidth={s.strokeWidth}
                strokeDasharray={s.dashed ? "5 3" : undefined}
                markerEnd={s.marker}
              />
              <g transform={`translate(${p.labelX - s.labelW / 2}, ${p.labelY - 11})`}>
                <rect
                  width={s.labelW}
                  height="22"
                  rx="5"
                  fill={s.fill}
                  stroke={s.border}
                  strokeWidth="1"
                />
                <text
                  x={s.labelW / 2}
                  y="14"
                  fill={s.textColor}
                  fontSize="9.5"
                  className="font-semibold"
                  textAnchor="middle"
                >
                  {s.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </>
  );
}
