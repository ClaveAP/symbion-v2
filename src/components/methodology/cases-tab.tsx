"use client";

import React from "react";

export function CasesTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Case 1: GAIL Jhiri CBG */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <span className="inline-flex px-2.5 py-0.5 rounded-md text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 whitespace-nowrap">
              Case Study 1: Input Deficit
            </span>
            <h3 className="text-[16px] font-semibold text-slate-900 mt-1.5">
              GAIL Compressed Biogas (CBG) Plant
            </h3>
            <span className="text-[12px] text-slate-500">
              Jhiri, Ranchi, Jharkhand, India
            </span>
          </div>
          <div className="text-right tabular-nums">
            <span className="text-[20px] font-bold text-[#1b5e3a] block">88.33%</span>
            <span className="text-[11px] text-slate-500">Capacity Restored</span>
          </div>
        </div>

        <div className="space-y-3 text-[12.5px] text-slate-600 leading-relaxed">
          <p>
            <strong>Imbalance Problem:</strong> Designed for 150 tonnes/day wet organic waste, operating at only 80 tonnes/day (53.33% capacity utilization) due to municipal segregation constraints, leaving an unutilized capacity gap of 70 t/day.
          </p>
          <p>
            <strong>Symbion Intervention:</strong> Sourced regional organic wastes (vegetable market sludge, agro-industrial manure) under representative α = 75% fulfillment (+52.5 t/d), increasing throughput to 132.5 t/day (88.33% utilization).
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-100 text-[11px] text-center">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-slate-500 block text-[10px]">Capacity Gain</span>
            <strong className="text-[#1b5e3a] text-[13px] tabular-nums">+65.6%</strong>
            <span className="text-slate-400 block text-[10px]">Relative Boost</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-slate-500 block text-[10px]">Gross Revenue</span>
            <strong className="text-slate-900 text-[13px] tabular-nums">₹4.21 Cr/yr</strong>
            <span className="text-slate-400 block text-[10px]">RM 2.37M / $510k</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-slate-500 block text-[10px]">Offset CO₂</span>
            <strong className="text-[#1b5e3a] text-[13px] tabular-nums">1,685 t/yr</strong>
            <span className="text-slate-400 block text-[10px]">Fossil Displaced</span>
          </div>
        </div>
      </div>

      {/* Case 2: NTPC Gadarwara STPS */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <span className="inline-flex px-2.5 py-0.5 rounded-md text-[11px] font-semibold text-sky-800 bg-sky-50 border border-sky-200 whitespace-nowrap">
              Case Study 2: Output Surplus
            </span>
            <h3 className="text-[16px] font-semibold text-slate-900 mt-1.5">
              Gadarwara Super Thermal Power Station
            </h3>
            <span className="text-[12px] text-slate-500">
              NTPC (2 × 800 MW), Madhya Pradesh, India
            </span>
          </div>
          <div className="text-right tabular-nums">
            <span className="text-[20px] font-bold text-sky-700 block">1.685M t</span>
            <span className="text-[11px] text-slate-500">Annual Ash Volume</span>
          </div>
        </div>

        <div className="space-y-3 text-[12.5px] text-slate-600 leading-relaxed">
          <p>
            <strong>Imbalance Problem:</strong> Generates 1,685,000 tonnes/year pulverized coal fly ash. Only 634,300 tonnes utilized in cement blending, leaving 1,050,700 tonnes/year (62.35%) unutilized surplus dumped into containment lagoons.
          </p>
          <p>
            <strong>Symbion Intervention:</strong> Identifies missing industrial functions: on-site fly ash brick manufacturing units, Pozzolanic cement (PPC) clinker replacement, and highway embankment stabilization corridors within a 50 km logistics radius.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-100 text-[11px] text-center">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-slate-500 block text-[10px]">Unutilized Pool</span>
            <strong className="text-rose-700 text-[13px] tabular-nums">1.05M t/yr</strong>
            <span className="text-slate-400 block text-[10px]">62.35% Surplus</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-slate-500 block text-[10px]">Recommended Sink</span>
            <strong className="text-slate-900 text-[13px]">Brick &amp; Roads</strong>
            <span className="text-slate-400 block text-[10px]">Eco-Materials</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-slate-500 block text-[10px]">Circular Recovery</span>
            <strong className="text-[#1b5e3a] text-[13px] tabular-nums">100%</strong>
            <span className="text-slate-400 block text-[10px]">Zero Landfill Target</span>
          </div>
        </div>
      </div>
    </div>
  );
}
