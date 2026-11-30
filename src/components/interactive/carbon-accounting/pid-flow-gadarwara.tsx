"use client";

import React from "react";
import { ArrowRight, Factory, Layers, ShieldCheck, Zap } from "lucide-react";

interface PidFlowGadarwaraProps {
  alphaPct: string;
}

export function PidFlowGadarwara({ alphaPct }: PidFlowGadarwaraProps) {
  return (
    <>
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-slate-700 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-01 / ESP-101
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              Dry Capture
              <ArrowRight className="w-3 h-3 text-slate-400 hidden lg:inline" />
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-sky-700 mb-2.5 border border-slate-200">
            <Factory className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            ESP Capture &amp; Pneumatic Silos
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Dry electrostatic precipitators extract combustion fly ash from 2 × 800 MW supercritical flue gas streams into 2,500-ton storage silos.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Gross Yield:</span>
            <strong className="text-slate-900">4,616 t/d</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Annual Gen:</span>
            <strong className="text-slate-900">1.685M t/yr</strong>
          </div>
          <div className="flex items-center gap-1.5 text-sky-700 font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-600 inline-block" />
            <span>ESP Operational</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-teal-800 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-02 / MILL-201
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              Cement
              <ArrowRight className="w-3 h-3 text-slate-400 hidden lg:inline" />
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-teal-700 mb-2.5 border border-slate-200">
            <Layers className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Portland Pozzolana Blending
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Fine air-classified pozzolanic fractions (Blaine &gt;320 m²/kg) co-ground with OPC clinker in closed-circuit ball mills for PPC production.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Base Absorbed:</span>
            <strong className="text-teal-800">634.3k t/yr (37.6%)</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Surplus Balance:</span>
            <strong className="text-slate-900">1.05M t/yr</strong>
          </div>
          <div className="flex items-center gap-1.5 text-teal-700 font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 inline-block" />
            <span>PPC Co-Grinding</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-amber-800 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-03 / GEO-301
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              Alkali Curing
              <ArrowRight className="w-3 h-3 text-slate-400 hidden lg:inline" />
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-amber-700 mb-2.5 border border-slate-200">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Planetary Non-Thermal Curing
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Surplus ash activated with aqueous sodium silicate/hydroxide solutions, establishing cross-linked sialate (Si-O-Al) networks without kiln heating.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Target Divert:</span>
            <strong className="text-amber-800">+788k t/yr (α={alphaPct}%)</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Energy Saved:</span>
            <strong className="text-slate-900">~80% vs Fired Brick</strong>
          </div>
          <div className="flex items-center gap-1.5 text-amber-700 font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 inline-block" />
            <span>Polymerization Active</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2 gap-1">
            <span className="px-2 py-0.5 rounded bg-white text-sky-800 text-[10.5px] font-semibold border border-slate-200 whitespace-nowrap">
              ST-04 / INFRA-401
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium whitespace-nowrap">
              Civil Sink
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-sky-700 mb-2.5 border border-slate-200">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="text-[13.5px] font-semibold text-slate-900 mb-1">
            Highway Embankment &amp; Pavers
          </h4>
          <p className="text-[12px] text-slate-600 leading-relaxed">
            Geopolymer bricks (&gt;12 MPa) and bulk structural fill for NHAI highway flyover embankments, permanently mitigating wet ash dyke breach hazards.
          </p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 tabular-nums">
          <div className="flex justify-between text-slate-600">
            <span>Total Circularity:</span>
            <strong className="text-sky-900">84.41% Combined</strong>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Risk Mitigated:</span>
            <strong className="text-sky-900">Slurry Dyke Breach</strong>
          </div>
          <div className="flex items-center gap-1.5 text-sky-700 font-medium pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-600 inline-block" />
            <span>100% MoEFCC Target</span>
          </div>
        </div>
      </div>
    </>
  );
}
