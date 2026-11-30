"use client";

import React from "react";
import {
  Factory,
  Recycle,
  Sparkles,
  Building2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface StatStripProps {
  partnerCount: number;
  verifiedCount: number;
}

export function StatStrip({ partnerCount, verifiedCount }: StatStripProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase font-bold text-slate-400">
            INDUSTRIAL PARTNERS
          </span>
          <span className="w-8 h-8 rounded-lg bg-slate-100 text-[#1b5e3a] flex items-center justify-center">
            <Factory className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[26px] font-bold text-slate-900">{partnerCount}</span>
          <span className="text-[13px] font-bold text-slate-600">Active Facilities</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#1b5e3a] text-[11.5px] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{verifiedCount} Physically Audited</span>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase font-bold text-slate-400">
            AGGREGATE RESIDUE VOLUME
          </span>
          <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center">
            <Recycle className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[26px] font-bold text-slate-900">6,310</span>
          <span className="text-[13px] font-bold text-slate-600">t/mo Eq.</span>
        </div>
        <span className="text-[11.5px] text-slate-500 font-medium">
          Consolidated monthly baseline
        </span>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase font-bold text-slate-400">
            CLUSTER CIRCULARITY RATE
          </span>
          <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[26px] font-bold text-[#1b5e3a]">28%</span>
          <span className="text-[12px] text-slate-500 font-semibold">/ Target 65%</span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div className="bg-[#1b5e3a] h-full rounded-full w-[28%]" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase font-bold text-slate-400">
            SYMBION PRIORITY PIPELINE
          </span>
          <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <Building2 className="w-4 h-4" />
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[26px] font-bold text-slate-900">1</span>
          <span className="text-[13px] font-bold text-slate-600">Gap Closure Source</span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-800 text-[11.5px] font-semibold">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>52.5 t/d Mandi Secondary Sourcing</span>
        </div>
      </div>
    </div>
  );
}
