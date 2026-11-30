"use client";

import React from "react";
import { formatCurrency } from "@/lib/currency";
import { Currency } from "@/types/symbion";
import { Clock, ShieldAlert, TrendingDown, Zap } from "lucide-react";

interface ResilienceStressPanelProps {
  currency: Currency;
  isJhiri: boolean;
  shockPct: number;
  onShockChange: (pct: number) => void;
  nominalIntake: number;
  remainingIntake: number;
  baseRevenue: number;
  remainingRevenue: number;
}

export function ResilienceStressPanel({
  currency,
  isJhiri,
  shockPct,
  onShockChange,
  nominalIntake,
  remainingIntake,
  baseRevenue,
  remainingRevenue,
}: ResilienceStressPanelProps) {
  const remainingMultiplier = (100 - shockPct) / 100;
  const intakeBarHeight = Math.max(12, Math.round(65 * remainingMultiplier));
  const revenueBarHeight = Math.max(12, Math.round(65 * remainingMultiplier));

  return (
    <div className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#1b5e3a] shrink-0" />
            <h3 className="text-[15px] font-semibold text-slate-900 tracking-tight">
              Resilience &amp; Business Risk Stress Test
            </h3>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-[#1b5e3a] text-[11px] font-semibold border border-slate-200 whitespace-nowrap shrink-0">
            Risk Audit
          </span>
        </div>
        <p className="text-[12.5px] text-slate-600 leading-relaxed">
          Does the facility remain viable if feedstock supply contracts by 20%?{" "}
          <strong className="text-slate-900 font-semibold">
            Yes, operations retain {(remainingMultiplier * 100).toFixed(0)}% of nominal throughput.
          </strong>
        </p>
      </div>

      {/* Shock Slider Control */}
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
        <div className="flex flex-wrap justify-between items-center text-[12px] gap-2">
          <span className="font-semibold text-slate-800">
            Feedstock Supply Shock:
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200 font-semibold text-[11px] tabular-nums whitespace-nowrap shrink-0">
            -{shockPct}% ({remainingIntake.toLocaleString()} {isJhiri ? "t/day" : "t/yr"})
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="80"
          step="5"
          value={shockPct}
          onChange={(e) => onShockChange(Number(e.target.value))}
          aria-label="Feedstock supply shock percentage"
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1b5e3a]"
        />

        <div className="flex justify-between text-[10.5px] text-slate-400 gap-1">
          <span>Baseline (0%)</span>
          <span>-20% Empirical</span>
          <span>-50% Critical</span>
          <span>-80% Shutdown</span>
        </div>
      </div>

      {/* Dual Bar Charts */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-semibold text-slate-800 truncate">
              Feedstock Intake
            </span>
            <span className="text-[10px] text-slate-400 shrink-0">
              {isJhiri ? "t/day" : "t/yr"}
            </span>
          </div>

          <div className="flex items-end gap-2 h-24 pt-3 px-1">
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9.5px] text-slate-400">0</span>
              <div className="w-full bg-slate-200 rounded-t" style={{ height: "4px" }} />
              <span className="text-[9px] text-slate-400 font-medium">Zero</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
              <span className="text-[10px] font-semibold text-slate-700 truncate w-full text-center tabular-nums">
                {nominalIntake.toLocaleString()}
              </span>
              <div className="w-full bg-slate-300 rounded-t" style={{ height: "65px" }} />
              <span className="text-[9px] text-slate-500 font-medium">Nominal</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
              <span className="text-[10px] font-semibold text-[#1b5e3a] truncate w-full text-center tabular-nums">
                {remainingIntake.toLocaleString()}
              </span>
              <div
                className="w-full bg-[#1b5e3a] rounded-t transition-all duration-300"
                style={{ height: `${intakeBarHeight}px` }}
              />
              <span className="text-[9px] text-[#1b5e3a] font-semibold">Shocked</span>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-semibold text-slate-800 truncate">
              Off-take Value
            </span>
            <span className="text-[10px] text-slate-400 shrink-0">Annual</span>
          </div>

          <div className="flex items-end gap-2 h-24 pt-3 px-1">
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9.5px] text-slate-400">0</span>
              <div className="w-full bg-slate-200 rounded-t" style={{ height: "4px" }} />
              <span className="text-[9px] text-slate-400 font-medium">Zero</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
              <span className="text-[10px] font-semibold text-slate-700 truncate w-full text-center tabular-nums">
                {formatCurrency(baseRevenue, currency, true)}
              </span>
              <div className="w-full bg-slate-300 rounded-t" style={{ height: "65px" }} />
              <span className="text-[9px] text-slate-500 font-medium">Nominal</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
              <span className="text-[10px] font-semibold text-[#1b5e3a] truncate w-full text-center tabular-nums">
                {formatCurrency(remainingRevenue, currency, true)}
              </span>
              <div
                className="w-full bg-[#1b5e3a] rounded-t transition-all duration-300"
                style={{ height: `${revenueBarHeight}px` }}
              />
              <span className="text-[9px] text-[#1b5e3a] font-semibold">Shocked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Shock Benchmarks */}
      <div className="grid grid-cols-3 gap-2 text-[10.5px] pt-1">
        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center gap-1 text-slate-500">
            <TrendingDown className="w-3 h-3 text-rose-500 shrink-0" />
            <span className="truncate">Shock</span>
          </div>
          <div className="text-[12px] font-semibold text-slate-900 mt-0.5">80% Safe</div>
          <span className="text-[10px] text-slate-400 block truncate">-20% supply</span>
        </div>

        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center gap-1 text-slate-500">
            <Clock className="w-3 h-3 text-amber-500 shrink-0" />
            <span className="truncate">Downtime</span>
          </div>
          <div className="text-[12px] font-semibold text-slate-900 mt-0.5">90% Yield</div>
          <span className="text-[10px] text-slate-400 block truncate">35d offline</span>
        </div>

        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center gap-1 text-slate-500">
            <Zap className="w-3 h-3 text-[#1b5e3a] shrink-0" />
            <span className="truncate">Off-take</span>
          </div>
          <div className="text-[12px] font-semibold text-slate-900 mt-0.5">100% SATAT</div>
          <span className="text-[10px] text-slate-400 block truncate">Bankable PPA</span>
        </div>
      </div>

      {/* Protection Health Pill */}
      <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#1b5e3a] shrink-0" />
          <span className="text-slate-800 font-semibold">
            Resilience Index: Protected
          </span>
        </div>
        <span className="text-[#1b5e3a] font-semibold tabular-nums text-[11.5px] whitespace-nowrap">
          {(remainingMultiplier * 100).toFixed(0)}% Capacity Retained
        </span>
      </div>
    </div>
  );
}
