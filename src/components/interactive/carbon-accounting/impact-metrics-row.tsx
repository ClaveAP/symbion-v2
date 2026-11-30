"use client";

import React from "react";
import { ScenarioCalculation } from "@/types/symbion";
import { Droplets, Factory, Home, Recycle, Trees, TrendingUp, Wind, Zap } from "lucide-react";

interface ImpactMetricsRowProps {
  scenario: ScenarioCalculation;
  formattedGrossValue: string;
}

export function ImpactMetricsRow({
  scenario,
  formattedGrossValue,
}: ImpactMetricsRowProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      <div className="rounded-xl bg-white p-5 border border-slate-300 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-600 font-semibold">
              Carbon Emissions Avoided
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[#1b5e3a]">
              <Wind className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-[26px] font-bold text-[#1b5e3a] tracking-tight tabular-nums">
              {scenario.avoidedCO2TonsYear.toLocaleString()}
            </span>
            <span className="text-[12px] font-medium text-slate-500">tCO₂e / year</span>
          </div>
        </div>
        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center gap-2">
          <Trees className="w-4 h-4 text-slate-400 shrink-0" />
          <p className="text-[12px] text-slate-600 leading-snug">
            Equivalent to <strong className="text-slate-900 font-semibold">27,500 trees</strong> or{" "}
            <strong className="text-slate-900 font-semibold">360 cars</strong> annually.
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-600 font-semibold">
              Organic Waste Diverted
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
              <Recycle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-[26px] font-bold text-slate-900 tracking-tight tabular-nums">
              {scenario.annualFeedstockProcessedTons.toLocaleString()}
            </span>
            <span className="text-[12px] font-medium text-slate-500">t / year</span>
          </div>
        </div>
        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center gap-2 text-slate-600">
          <Droplets className="w-4 h-4 text-slate-400 shrink-0" />
          <p className="text-[12px] leading-snug">
            <strong className="text-slate-900 font-semibold">{scenario.totalInputPerDay} t/day</strong> wet organic waste diverted to CSTR digestion.
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-600 font-semibold">
              Compressed Biogas Yield
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-[26px] font-bold text-slate-900 tracking-tight tabular-nums">
              {scenario.cbgProductionTonsYear.toLocaleString()}
            </span>
            <span className="text-[12px] font-medium text-slate-500">tons / year</span>
          </div>
        </div>
        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center gap-2 text-slate-600">
          <Home className="w-4 h-4 text-slate-400 shrink-0" />
          <p className="text-[12px] leading-snug">
            Yields <strong className="text-slate-900 font-semibold">{(scenario.energyMJYear / 1000).toLocaleString()} GJ/yr</strong> clean biomethane fuel.
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-white p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-600 font-semibold">
              Annual Commercial Dividends
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-[26px] font-bold text-[#1b5e3a] tracking-tight tabular-nums">
              {formattedGrossValue}
            </span>
            <span className="text-[12px] font-medium text-slate-500">/ year</span>
          </div>
        </div>
        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center gap-2 text-slate-600">
          <Factory className="w-4 h-4 text-slate-400 shrink-0" />
          <p className="text-[12px] leading-snug">
            Combined commercial sales across CBG fuel and Fermented Organic Manure (FOM).
          </p>
        </div>
      </div>
    </div>
  );
}
