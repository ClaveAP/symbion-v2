"use client";

import React from "react";
import { FileText } from "lucide-react";
import { LITERATURE_REFERENCES } from "./data";

export function ReferencesTab() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#1b5e3a]" />
          <h2 className="text-[15.5px] font-semibold text-slate-900">
            Official Literature &amp; Policy Citation Registry
          </h2>
        </div>
        <span className="text-[11px] text-slate-700 font-semibold bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200 whitespace-nowrap">
          8 Peer-Reviewed Sources
        </span>
      </div>

      <div className="space-y-3">
        {LITERATURE_REFERENCES.map((ref, idx) => (
          <div
            key={ref.citation}
            className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-2 hover:bg-slate-50 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11.5px] font-semibold text-slate-600">
                [{idx + 1}] {ref.domain}
              </span>
              <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200 whitespace-nowrap">
                {ref.tag}
              </span>
            </div>
            <p className="text-[12.5px] text-slate-800 leading-relaxed">
              {ref.citation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
