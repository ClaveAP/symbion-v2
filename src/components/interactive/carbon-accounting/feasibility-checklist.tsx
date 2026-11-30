"use client";

import React from "react";
import { Check, Download, Handshake } from "lucide-react";

interface FeasibilityChecklistProps {
  onDownloadPdf: () => void;
  onSubmitPartnership: () => void;
}

const CHECKS = [
  {
    title: "Sustainable & Abundant Feedstock Security",
    body: "Municipal wet waste combined with wholesale vegetable market residue secures 88.33% design capacity across 330 operational days/year.",
  },
  {
    title: "Bankable Commercial Payback",
    body: "Projected positive cashflows starting Q3 of operations, achieving full capital payback within 3.2 years via SATAT offtake.",
  },
  {
    title: "Environmental Compliance & Net-Zero Target",
    body: "Diverts 43,725 t/yr of organic waste from unmanaged dumpsites, directly avoiding 1,685 tCO₂e/yr in equivalent fossil emissions.",
  },
];

export function FeasibilityChecklist({
  onDownloadPdf,
  onSubmitPartnership,
}: FeasibilityChecklistProps) {
  return (
    <div className="lg:col-span-6 rounded-xl bg-white p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h3 className="text-[16px] font-semibold text-slate-900">
            Eco-Industrial Investment Assessment
          </h3>
          <span className="px-2.5 py-1 rounded-md bg-slate-100 text-[#1b5e3a] text-[11.5px] font-semibold border border-slate-200 whitespace-nowrap shrink-0">
            Score: 94/100
          </span>
        </div>

        <div className="space-y-2.5 my-4">
          {CHECKS.map((item) => (
            <div key={item.title} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-5 h-5 rounded-md bg-[#1b5e3a] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-[13px] font-semibold text-slate-900">{item.title}</h4>
                <p className="text-[12px] text-slate-600 mt-0.5 leading-snug">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onDownloadPdf}
          className="w-full sm:w-auto px-4 py-2.5 bg-[#1b5e3a] hover:bg-[#14482c] text-white rounded-lg text-[12.5px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          <span>Download Executive Brief</span>
        </button>
        <button
          type="button"
          onClick={onSubmitPartnership}
          className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[12.5px] font-semibold transition-colors flex items-center justify-center gap-2 border border-slate-200 cursor-pointer whitespace-nowrap"
        >
          <Handshake className="w-4 h-4 text-[#1b5e3a]" />
          <span>Submit Partnership Inquiry</span>
        </button>
      </div>
    </div>
  );
}
