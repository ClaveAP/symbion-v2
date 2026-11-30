"use client";

import React from "react";
import { Binary } from "lucide-react";
import { MethodologyCard } from "@/components/interactive/methodology-card";

const CONSTANTS = [
  {
    symbol: "HHV_CBG",
    desc: "Compressed Biogas Higher Heating Value",
    value: "52.0",
    color: "text-[#1b5e3a]",
    unit: "MJ / kg",
    source: "SATAT / MoPNG Technical Standards (95% CH₄)",
  },
  {
    symbol: "C_MMBtu",
    desc: "British Thermal Unit Equivalent Conversion",
    value: "1,055.06",
    color: "text-sky-700",
    unit: "MJ / MMBtu",
    source: "ISO 13686 Natural Gas Measurement Standard",
  },
  {
    symbol: "P_CBG",
    desc: "SATAT Fixed Commercial Procurement Price",
    value: "1,478.0",
    color: "text-amber-700",
    unit: "INR / MMBtu",
    source: "GAIL & Indian Oil SATAT Public Tariff Sheet",
  },
  {
    symbol: "EF_NG",
    desc: "Natural Gas Displaced Combustion Emission Factor",
    value: "56.1",
    color: "text-rose-700",
    unit: "kg CO₂ / GJ",
    source: "IPCC Guidelines for National GHG Inventories",
  },
  {
    symbol: "t_op",
    desc: "Annual Effective Plant Operating Days",
    value: "330",
    color: "text-slate-800",
    unit: "Days / Year",
    source: "Standard Industrial Availability (35 days maintenance)",
  },
];

export function EquationsTab() {
  return (
    <div className="space-y-6">
      <MethodologyCard />

      <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Binary className="w-5 h-5 text-[#1b5e3a]" />
            <h2 className="text-[15px] font-semibold text-slate-900">
              Thermodynamic Parameters &amp; Empirical Constants
            </h2>
          </div>
          <span className="text-[11.5px] text-slate-500 font-medium">
            Certified Physical Constants
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[12.5px] border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-[11.5px] text-slate-600 font-semibold">
                <th className="py-2.5 px-3">Symbol</th>
                <th className="py-2.5 px-3">Parameter Description</th>
                <th className="py-2.5 px-3">Standard Value</th>
                <th className="py-2.5 px-3">Unit</th>
                <th className="py-2.5 px-3">Empirical Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CONSTANTS.map((row) => (
                <tr key={row.symbol} className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-semibold text-slate-800">{row.symbol}</td>
                  <td className="py-3 px-3 font-medium text-slate-900">{row.desc}</td>
                  <td className={`py-3 px-3 font-bold tabular-nums ${row.color}`}>{row.value}</td>
                  <td className="py-3 px-3 text-slate-600 whitespace-nowrap">{row.unit}</td>
                  <td className="py-3 px-3 text-slate-500 text-[12px]">{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
