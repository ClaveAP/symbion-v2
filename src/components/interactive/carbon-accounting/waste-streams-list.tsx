"use client";

import React from "react";
import { Droplets, Egg, Layers, Trees, Wheat } from "lucide-react";

const STREAMS = [
  {
    name: "1. Segregated Municipal Wet Waste",
    subtitle: "Priority #1 — Committed Baseline Supply",
    subtitleColor: "text-[#1b5e3a]",
    value: "80.0",
    barColor: "bg-[#1b5e3a] w-full",
    iconBg: "bg-[#1b5e3a] text-white",
    footerLeft: "Recommendation: GAIL Jhiri CBG Plant Intake",
    footerRight: "100% Committed",
    footerColor: "text-[#1b5e3a]",
    Icon: Droplets,
  },
  {
    name: "2. Wholesale Agri-Mandi Vegetable Waste",
    subtitle: "Priority #2 — Secondary Gap Closure",
    subtitleColor: "text-amber-700",
    value: "52.5",
    barColor: "bg-amber-500 w-[75%]",
    iconBg: "bg-amber-100 text-amber-700",
    footerLeft: "Recommendation: Secondary Anaerobic Co-Digestion",
    footerRight: "Gap Closure α = 75%",
    footerColor: "text-amber-700",
    Icon: Wheat,
  },
  {
    name: "3. Agricultural Crop Residue / Straw",
    subtitle: "C/N Ratio Balancing & Biomass Briquetting",
    subtitleColor: "text-slate-500",
    value: "30.0",
    barColor: "bg-teal-600 w-[50%]",
    iconBg: "bg-teal-100 text-teal-700",
    footerLeft: "Recommendation: Thermal densification & co-digestion",
    footerRight: "Identified (50%)",
    footerColor: "text-teal-700",
    Icon: Trees,
  },
  {
    name: "4. Dairy Cattle Slurry & Manure",
    subtitle: "Microbial Inoculum & Bio-Slurry",
    subtitleColor: "text-slate-500",
    value: "20.0",
    barColor: "bg-slate-400 w-[35%]",
    iconBg: "bg-slate-200 text-slate-700",
    footerLeft: "Recommendation: Anaerobic bacterial starter",
    footerRight: "Active Supply (35%)",
    footerColor: "text-slate-600",
    Icon: Egg,
  },
  {
    name: "5. Pulverized Coal Fly Ash (NTPC)",
    subtitle: "Gadarwara STPS — 1.05M t/yr Unutilized",
    subtitleColor: "text-sky-700",
    value: "4,616",
    barColor: "bg-sky-600 w-[37.6%]",
    iconBg: "bg-sky-100 text-sky-700",
    footerLeft: "Recommendation: Cement blending & geopolymer bricks",
    footerRight: "37.6% Absorbed",
    footerColor: "text-sky-700",
    Icon: Layers,
  },
];

export function WasteStreamsList() {
  return (
    <div className="lg:col-span-6 rounded-xl bg-white p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 className="text-[16px] font-semibold text-slate-900">
            5 Identified Industrial &amp; Urban Waste Streams
          </h3>
          <span className="text-[11px] text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200 font-medium whitespace-nowrap shrink-0">
            Jhiri &amp; Gadarwara
          </span>
        </div>
        <p className="text-[12px] text-slate-500 mb-3">
          Spatial inventory of regional biomass and industrial byproducts ready for valorization.
        </p>

        <div className="space-y-3">
          {STREAMS.map((stream) => {
            const Icon = stream.Icon;
            return (
              <div key={stream.name} className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${stream.iconBg}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[12.5px] font-semibold text-slate-900 block leading-tight truncate">
                        {stream.name}
                      </span>
                      <span className={`text-[11px] font-medium block truncate ${stream.subtitleColor}`}>
                        {stream.subtitle}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <span className="text-[14px] font-bold text-slate-900 block leading-tight">
                      {stream.value}
                    </span>
                    <span className="text-[10.5px] text-slate-400">tons / day</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-2">
                  <div className={`h-full rounded-full ${stream.barColor}`} />
                </div>
                <div className="flex flex-wrap justify-between items-center mt-1.5 text-[11px] text-slate-500 gap-1">
                  <span>{stream.footerLeft}</span>
                  <span className={`font-semibold whitespace-nowrap ${stream.footerColor}`}>
                    {stream.footerRight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-slate-500 text-[11.5px]">
        <span>Aggregated Sinks: 2 National Industrial Hubs</span>
        <span className="text-[#1b5e3a] font-semibold flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1b5e3a] inline-block shrink-0" />
          Empirical Field Data Synchronized
        </span>
      </div>
    </div>
  );
}
