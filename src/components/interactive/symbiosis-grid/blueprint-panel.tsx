"use client";

import React from "react";
import { ArrowDown, RefreshCw, Rocket } from "lucide-react";

interface BlueprintPanelProps {
  formattedGrossValue: string;
  onRecalculate: () => void;
  onApplyCooperation: () => void;
}

const PIPELINE_STEPS = [
  {
    step: 1,
    title: "Segregated Wet Feedstock Intake",
    subtitle: "Ranchi Municipal wet waste + Pandra wholesale mandi",
    value: "132.5",
    unit: "t / day",
    highlight: false,
  },
  {
    step: 2,
    title: "High-Rate Anaerobic CSTR Digestion",
    subtitle: "Sealed thermophilic biomethane generation",
    value: "43,725",
    unit: "t / yr processed",
    highlight: true,
  },
  {
    step: 3,
    title: "Clean Energy Yield (CBG)",
    subtitle: "Upgraded biomethane vehicle fuel & grid injection",
    value: "1,650",
    unit: "tons CBG / yr",
    highlight: false,
  },
];

export function BlueprintPanel({
  formattedGrossValue,
  onRecalculate,
  onApplyCooperation,
}: BlueprintPanelProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Value Recovery Blueprint
            </span>
            <h3 className="text-[15px] font-bold text-slate-900 tracking-tight">
              Capacity Gap Closure (GAIL Jhiri)
            </h3>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#1b5e3a] text-white text-[11px] font-semibold whitespace-nowrap shrink-0">
            88.33% Restored
          </span>
        </div>

        {/* Utilization Progress */}
        <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 mb-1.5">
            <span>Baseline Utilization → Integrated Target</span>
            <span className="font-bold text-[#1b5e3a] whitespace-nowrap">
              53.3% → 88.3% (+65.6%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden flex">
            <div className="h-full bg-slate-500" style={{ width: "53.3%" }} />
            <div className="h-full bg-[#1b5e3a]" style={{ width: "35.0%" }} />
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1.5">
            <span>Baseline: 80.0 t/d</span>
            <span>Mandi Addition: +52.5 t/d</span>
            <span>Design Cap: 150 t/d</span>
          </div>
        </div>

        {/* 4-Step Valorization Waterfall Flow */}
        <div className="space-y-1.5 mt-3">
          <span className="text-[11px] font-semibold text-slate-500 block">
            4-Step Empirical Value Pipeline
          </span>

          {PIPELINE_STEPS.map((item) => (
            <React.Fragment key={item.step}>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-[11.5px] gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-5 h-5 rounded-md bg-[#1b5e3a] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                    {item.step}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 leading-tight truncate">
                      {item.title}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`font-bold block ${
                      item.highlight ? "text-[#1b5e3a]" : "text-slate-900"
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="text-[9.5px] text-slate-400">{item.unit}</span>
                </div>
              </div>

              <div className="flex justify-center -my-1 text-slate-400">
                <ArrowDown className="w-3 h-3 text-slate-400" />
              </div>
            </React.Fragment>
          ))}

          {/* Step 4 */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-[11.5px] gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-5 h-5 rounded-md bg-[#1b5e3a] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                4
              </div>
              <div className="min-w-0">
                <div className="font-bold text-slate-900 leading-tight truncate">
                  Gross Valorization Revenue (CBG + FOM)
                </div>
                <div className="text-[10px] text-slate-500 truncate">
                  85,800 GJ/yr bio-energy + 8,250 t/yr organic manure
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="font-bold text-[#1b5e3a] block">{formattedGrossValue}</span>
              <span className="text-[9.5px] text-slate-400">/ year</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={onRecalculate}
          className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 border border-slate-200 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
          <span>Recalculate Yield</span>
        </button>

        <button
          type="button"
          onClick={onApplyCooperation}
          className="py-2.5 px-3 rounded-xl bg-[#1b5e3a] hover:bg-[#144a2d] text-white text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
        >
          <Rocket className="w-3.5 h-3.5 text-white" />
          <span>Apply Partnership</span>
        </button>
      </div>
    </div>
  );
}
