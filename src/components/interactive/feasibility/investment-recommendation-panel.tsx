"use client";

import React from "react";
import { CheckCircle2, ThumbsUp } from "lucide-react";

interface InvestmentRecommendationPanelProps {
  caseTitle: string;
  isJhiri: boolean;
}

export function InvestmentRecommendationPanel({
  caseTitle,
  isJhiri,
}: InvestmentRecommendationPanelProps) {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-5 h-5 text-[#1b5e3a] shrink-0" />
            <h3 className="text-[15px] font-semibold text-slate-900 tracking-tight">
              Project Feasibility &amp; Recommendation
            </h3>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#1b5e3a] text-white text-[11px] font-semibold whitespace-nowrap shrink-0 tabular-nums">
            Feasible • 94/100
          </span>
        </div>
        <p className="text-[12.5px] text-slate-500 leading-relaxed">
          Integrated techno-economic evaluation for {caseTitle}.
        </p>
      </div>

      {/* 3 Checklist Items */}
      <div className="space-y-2.5">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#1b5e3a] shrink-0 mt-0.5" />
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[12.5px] font-semibold text-slate-900">
                Feedstock Buffer Exceeds Threshold
              </span>
              <span className="text-[11px] text-[#1b5e3a] font-semibold whitespace-nowrap">
                88.33% Utilization
              </span>
            </div>
            <p className="text-[11.5px] text-slate-500 mt-0.5 leading-relaxed">
              {isJhiri
                ? "Secondary agro-mandi waste (+52.5 t/d) bridges 75% of the input gap, lifting throughput to 132.5 t/d."
                : "Secondary cement absorption utilizes 634,300 t/yr with remaining surplus addressed by brick/embankment sinks."}
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#1b5e3a] shrink-0 mt-0.5" />
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[12.5px] font-semibold text-slate-900">
                Bankable Off-Take Framework
              </span>
              <span className="text-[11px] text-[#1b5e3a] font-semibold whitespace-nowrap">
                Policy Backed
              </span>
            </div>
            <p className="text-[11.5px] text-slate-500 mt-0.5 leading-relaxed">
              {isJhiri
                ? "Generates guaranteed revenue through national SATAT procurement and City Gas Distribution injection."
                : "Guaranteed absorption through regional infrastructure mandates and green building procurement standards."}
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#1b5e3a] shrink-0 mt-0.5" />
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[12.5px] font-semibold text-slate-900">
                High Resilience to Supply Shocks
              </span>
              <span className="text-[11px] text-[#1b5e3a] font-semibold whitespace-nowrap">
                Low Risk
              </span>
            </div>
            <p className="text-[11.5px] text-slate-500 mt-0.5 leading-relaxed">
              Under a severe 20% feedstock shock, the facility maintains 80% operational cashflow above break-even.
            </p>
          </div>
        </div>
      </div>

      {/* Decision Banner */}
      <div className="bg-[#1b5e3a] p-3.5 rounded-xl text-white space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ThumbsUp className="w-4 h-4 text-white shrink-0" />
            <span className="text-[13px] font-semibold tracking-tight">
              Decision: Recommended to Proceed
            </span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white text-[#1b5e3a] text-[11px] font-semibold whitespace-nowrap shrink-0 tabular-nums">
            94/100 • Grade A+
          </span>
        </div>
        <p className="text-[11.5px] text-white/90 leading-relaxed">
          Execute secondary sourcing agreements to close the resource imbalance and capture projected economic gains.
        </p>
      </div>

      {/* 3 Key Pillars Strip */}
      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
        <div className="leading-relaxed">
          <strong className="text-slate-900 block">1. Siting</strong>
          <span className="text-slate-500">Haulage radius &lt; 15 km cuts freight cost.</span>
        </div>
        <div className="leading-relaxed">
          <strong className="text-slate-900 block">2. Emissions</strong>
          <span className="text-slate-500">Avoids 1,685 tCO₂e/yr fossil emissions.</span>
        </div>
        <div className="leading-relaxed">
          <strong className="text-slate-900 block">3. Policy</strong>
          <span className="text-slate-500">Statutory &amp; environmental compliance met.</span>
        </div>
      </div>
    </div>
  );
}
