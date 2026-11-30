"use client";

import React from "react";
import { ScenarioCalculation } from "@/types/symbion";
import { ArrowRight, Factory, Recycle, TrendingUp, Zap } from "lucide-react";

interface PidFlowJhiriProps {
  scenario: ScenarioCalculation;
  alphaPct: string;
  formattedGrossValue: string;
}

export function PidFlowJhiri({
  scenario,
  alphaPct,
  formattedGrossValue,
}: PidFlowJhiriProps) {
  return (
    <>
      {/* STAGE 1 */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-slate-700 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-01 / SUMP-101
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              Intake
              <ArrowRight className="w-3 h-3 text-slate-400 hidden lg:inline" />
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-[#1b5e3a] mb-2.5 border border-slate-200">
            <Factory className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Feedstock Intake &amp; Maceration
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Municipal wet waste (80.0 t/d) blended with Pandra Mandi residues (+52.5 t/d at α={alphaPct}%). High-shear maceration adjusts total solids to 10–12% TS.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Intake Rate:</span>
            <strong className="text-slate-900">{scenario.totalInputPerDay} t/d</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Annual Mass:</span>
            <strong className="text-slate-900">{scenario.annualFeedstockProcessedTons.toLocaleString()} t/yr</strong>
          </div>
          <div className="flex items-center gap-1.5 text-[#1b5e3a] font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1b5e3a] inline-block" />
            <span>Inflow Synchronized</span>
          </div>
        </div>
      </div>

      {/* STAGE 2 */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-teal-800 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-02 / CSTR-201
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              Digestion
              <ArrowRight className="w-3 h-3 text-slate-400 hidden lg:inline" />
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-teal-700 mb-2.5 border border-slate-200">
            <Recycle className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Continuous CSTR Digestion
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Four-stage biological digestion (hydrolysis to methanogenesis) at 37°C with 28-day HRT. Closed headspace prevents fugitive methane release.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Capacity Util:</span>
            <strong className="text-teal-800">{scenario.utilizationPct}%</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Raw Biogas:</span>
            <strong className="text-slate-900">~8,250 Nm³/d</strong>
          </div>
          <div className="flex items-center gap-1.5 text-teal-700 font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 inline-block" />
            <span>Thermophilic Stable</span>
          </div>
        </div>
      </div>

      {/* STAGE 3 */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-amber-800 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-03 / PSA-301
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              PSA Refining
              <ArrowRight className="w-3 h-3 text-slate-400 hidden lg:inline" />
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-amber-700 mb-2.5 border border-slate-200">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Desulfurization &amp; PSA Stripping
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Biological trickling filter scrubs H₂S (&lt;20 ppm), followed by 4-column PSA membrane separation yielding fuel-grade biomethane (≥94% CH₄, 52 MJ/kg).
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>CBG Yield:</span>
            <strong className="text-amber-800">{scenario.cbgProductionTonsYear} t/yr</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Thermal Energy:</span>
            <strong className="text-slate-900">{(scenario.energyMJYear / 1e6).toFixed(1)}M MJ/yr</strong>
          </div>
          <div className="flex items-center gap-1.5 text-amber-700 font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 inline-block" />
            <span>Gas Purity ≥94%</span>
          </div>
        </div>
      </div>

      {/* STAGE 4 */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-[#1b5e3a] text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-04 / DISP-401
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium whitespace-nowrap">
              Dispatch
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-[#1b5e3a] mb-2.5 border border-slate-200">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Dual Commercial Off-Take
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Compressed Gas Grid (250 bar) injection under SATAT indexation, paired with dewatered FOM organic fertilizer cake (8,250 t/yr) dispatched to farmer cooperatives.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Avoided CO₂:</span>
            <strong className="text-slate-900">~{Math.round(scenario.avoidedCO2TonsYear).toLocaleString()} t/yr</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Gross Value:</span>
            <strong className="text-[#1b5e3a]">{formattedGrossValue}/yr</strong>
          </div>
          <div className="flex items-center gap-1.5 text-[#1b5e3a] font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1b5e3a] inline-block" />
            <span>Commercial Dispatch</span>
          </div>
        </div>
      </div>
    </>
  );
}
