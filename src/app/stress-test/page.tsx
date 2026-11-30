"use client";

import React from "react";
import { useSymbion } from "@/context/symbion-context";
import { StressTestTerminal } from "@/components/interactive/stress-test-terminal";
import { ProjectFeasibilityCard } from "@/components/interactive/project-feasibility-card";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  AlertOctagon,
  CheckCircle2,
} from "lucide-react";

export default function StressTestPage() {
  const { isJhiri } = useSymbion();

  return (
    <div className="space-y-8">
      {/* Clean Airy Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200/80 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[24px] sm:text-[28px] font-semibold text-slate-900 tracking-tight leading-tight">
              Resilience & Stress Testing
            </h1>
            <StatusBadge type={isJhiri ? "INPUT_DEFICIT" : "OUTPUT_SURPLUS"} />
          </div>
          <p className="text-[13.5px] text-slate-500 mt-1.5 max-w-2xl">
            Simulating industrial network shocks across upstream feedstock supply, operational run-time, and downstream off-take.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[12px] shrink-0">
          <span className="px-3 py-1.5 rounded-lg bg-white text-slate-700 font-medium border border-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#1b5e3a] shrink-0" />
            <span>Robustness Index: 76.7% Retention</span>
          </span>
        </div>
      </div>

      {/* Regional Project Feasibility & Business Risk Assessment */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-semibold text-slate-900">
              Regional Project Feasibility & Business Risk Assessment
            </h2>
            <p className="text-[13px] text-slate-500 mt-0.5">
              Interactive sensitivity slider (-20% shock test) with verified environmental and financial checklists.
            </p>
          </div>
          <span className="text-[12.5px] font-semibold text-[#1b5e3a] shrink-0">
            Grade A+ • 94/100
          </span>
        </div>
        <ProjectFeasibilityCard />
      </div>

      {/* Main Interactive Stress Test Simulator */}
      <div className="space-y-4">
        <StressTestTerminal />
      </div>

      {/* Section 6 Empirical Shock Scenarios Matrix */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-rose-600" />
            <h2 className="text-[15px] font-bold text-slate-900">
              Paper Section 6: Standardized Shock Benchmark Matrix (α = 75%)
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-500 font-semibold">
            EMPIRICAL DATASET
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {/* Shock 1 */}
          <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-rose-800">
                UPSTREAM SHOCK
              </span>
              <span className="px-2 py-0.5 rounded text-[10.5px] font-mono bg-rose-200 text-rose-900 font-bold">
                80% Retention
              </span>
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-slate-900">
                Feedstock Supply Shock (-20%)
              </h3>
              <p className="text-[11.5px] text-slate-600 mt-1">
                Seasonal agro-residue contraction reduces additional supply from 52.5 t/d to 42.0 t/d.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-rose-200 text-[11px] font-mono space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Intake Rate:</span>
                <span className="font-bold text-slate-800">122.0 t/day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Utilization:</span>
                <span className="font-bold text-slate-800">81.33% (vs 88.33%)</span>
              </div>
            </div>
          </div>

          {/* Shock 2 */}
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-amber-800">
                PROCESSING SHOCK
              </span>
              <span className="px-2 py-0.5 rounded text-[10.5px] font-mono bg-amber-200 text-amber-900 font-bold">
                80% Retention
              </span>
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-slate-900">
                Operating-Time Shock (-20%)
              </h3>
              <p className="text-[11.5px] text-slate-600 mt-1">
                Unscheduled anaerobic digester maintenance curtails annual run-time from 330 to 264 days.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-amber-200 text-[11px] font-mono space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Annual Feedstock:</span>
                <span className="font-bold text-slate-800">13,860 t/year</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CBG Yield:</span>
                <span className="font-bold text-slate-800">462.0 t/year</span>
              </div>
            </div>
          </div>

          {/* Shock 3 */}
          <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-indigo-800">
                DOWNSTREAM SHOCK
              </span>
              <span className="px-2 py-0.5 rounded text-[10.5px] font-mono bg-indigo-200 text-indigo-900 font-bold">
                70% Retention
              </span>
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-slate-900">
                CBG Off-Take Shock (-30%)
              </h3>
              <p className="text-[11.5px] text-slate-600 mt-1">
                City gas network compressor downtime suppresses downstream demand absorption.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-indigo-200 text-[11px] font-mono space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Absorbed CBG:</span>
                <span className="font-bold text-slate-800">404.25 t/year</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Energy Value:</span>
                <span className="font-bold text-slate-800">21.02M MJ/year</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
