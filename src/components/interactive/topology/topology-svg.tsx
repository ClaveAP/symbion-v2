"use client";

import React from "react";
import { ScenarioCalculation } from "@/types/symbion";
import { NodePosition, StreamFilter } from "./types";

interface TopologySvgProps {
  isJhiri: boolean;
  activeFilter: StreamFilter;
  nodes: Record<string, NodePosition>;
  scenario: ScenarioCalculation;
}

export function TopologySvg({ isJhiri, activeFilter, nodes, scenario }: TopologySvgProps) {
  const createPath = (sourceId: string, targetId: string) => {
    const s = nodes[sourceId];
    const t = nodes[targetId];
    if (!s || !t) return { d: "", labelX: 0, labelY: 0 };

    const startX = s.x + s.w;
    const startY = s.y + s.h / 2;
    const endX = t.x;
    const endY = t.y + t.h / 2;
    const dx = Math.abs(endX - startX) * 0.5;

    return {
      d: `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`,
      labelX: (startX + endX) / 2,
      labelY: (startY + endY) / 2,
    };
  };

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
      <defs>
        <marker id="arrowhead-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1b5e3a" />
        </marker>
        <marker id="arrowhead-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155" />
        </marker>
        <marker id="arrowhead-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563eb" />
        </marker>
        <marker id="arrowhead-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
        </marker>
      </defs>

      {isJhiri ? (
        <>
          {(activeFilter === "all" || activeFilter === "feedstock") && (() => {
            const p = createPath("muni", "hub");
            return (
              <g>
                <path d={p.d} fill="none" stroke="#1b5e3a" strokeWidth="3.5" markerEnd="url(#arrowhead-green)" />
                <g transform={`translate(${p.labelX - 75}, ${p.labelY - 14})`}>
                  <rect width="150" height="26" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                  <text x="75" y="17" fill="#0f172a" fontSize="11" className="font-semibold tabular-nums" textAnchor="middle">
                    Baseline: 80.0 t/d
                  </text>
                </g>
              </g>
            );
          })()}

          {(activeFilter === "all" || activeFilter === "feedstock") && (() => {
            const p = createPath("agri", "hub");
            return (
              <g>
                <path d={p.d} fill="none" stroke="#334155" strokeWidth="3.5" strokeDasharray="6 4" className="animate-flow" markerEnd="url(#arrowhead-slate)" />
                <g transform={`translate(${p.labelX - 85}, ${p.labelY - 14})`}>
                  <rect width="170" height="26" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                  <text x="85" y="17" fill="#1b5e3a" fontSize="11" className="font-semibold tabular-nums" textAnchor="middle">
                    +ΔS: {scenario.additionalSupplyPerDay} t/d ({(scenario.alpha * 100).toFixed(0)}%)
                  </text>
                </g>
              </g>
            );
          })()}

          {(activeFilter === "all" || activeFilter === "outputs") && (() => {
            const p = createPath("hub", "cbg");
            return (
              <g>
                <path d={p.d} fill="none" stroke="#2563eb" strokeWidth="3.5" markerEnd="url(#arrowhead-blue)" />
                <g transform={`translate(${p.labelX - 70}, ${p.labelY - 14})`}>
                  <rect width="140" height="26" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
                  <text x="70" y="17" fill="#1d4ed8" fontSize="11" className="font-semibold tabular-nums" textAnchor="middle">
                    CBG: {scenario.cbgProductionTonsYear} t/yr
                  </text>
                </g>
              </g>
            );
          })()}

          {(activeFilter === "all" || activeFilter === "outputs") && (() => {
            const p = createPath("hub", "fom");
            return (
              <g>
                <path d={p.d} fill="none" stroke="#1b5e3a" strokeWidth="3.5" markerEnd="url(#arrowhead-green)" />
                <g transform={`translate(${p.labelX - 75}, ${p.labelY - 14})`}>
                  <rect width="150" height="26" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                  <text x="75" y="17" fill="#1b5e3a" fontSize="11" className="font-semibold tabular-nums" textAnchor="middle">
                    FOM: {scenario.fomProductionTonsYear} t/yr
                  </text>
                </g>
              </g>
            );
          })()}
        </>
      ) : (
        <>
          {(() => {
            const p = createPath("ntpc", "cement");
            return (
              <g>
                <path d={p.d} fill="none" stroke="#0284c7" strokeWidth="4" markerEnd="url(#arrowhead-blue)" />
                <g transform={`translate(${p.labelX - 95}, ${p.labelY - 14})`}>
                  <rect width="190" height="26" rx="6" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="1.5" />
                  <text x="95" y="17" fill="#0369a1" fontSize="11" className="font-semibold tabular-nums" textAnchor="middle">
                    Utilized: 634.3k t/yr (38%)
                  </text>
                </g>
              </g>
            );
          })()}

          {(() => {
            const p = createPath("ntpc", "surplus");
            return (
              <g>
                <path d={p.d} fill="none" stroke="#dc2626" strokeWidth="4" strokeDasharray="6 4" className="animate-flow" markerEnd="url(#arrowhead-red)" />
                <g transform={`translate(${p.labelX - 105}, ${p.labelY - 14})`}>
                  <rect width="210" height="26" rx="6" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
                  <text x="105" y="17" fill="#b91c1c" fontSize="11" className="font-semibold tabular-nums" textAnchor="middle">
                    Unutilized: 1.05M t/yr (62%)
                  </text>
                </g>
              </g>
            );
          })()}
        </>
      )}
    </svg>
  );
}
