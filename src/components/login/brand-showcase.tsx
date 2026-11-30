"use client";

import React from "react";
import Image from "next/image";
import { Check, ShieldCheck } from "lucide-react";

const VALUE_POINTS = [
  {
    title: "Dual Role-Based Workspaces",
    desc: "Executive Synthesis tailored for senior leadership, and Data Integration Hub for plant operations.",
  },
  {
    title: "Automated Techno-Economic Valuation",
    desc: "Live multi-currency financial models (MYR, IDR, USD) and ISO 14064 verified carbon abatement accounting.",
  },
  {
    title: "Enterprise Security & Data Integrity",
    desc: "Confidential feedstock stoichiometry and proprietary throughput records encrypted to international standards.",
  },
];

export function BrandShowcase() {
  return (
    <div className="md:col-span-5 bg-gradient-to-br from-[#072416] via-[#0e3b25] to-[#092215] p-6 sm:p-9 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-white/10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b border-l border-white/10 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-xl bg-white/10 p-1.5 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-xs shrink-0">
            <Image
              src="/images/symbion-logo.png"
              alt="Symbion Emblem"
              width={38}
              height={38}
              className="object-contain"
              priority
            />
          </div>
          <div>
            <p className="font-semibold text-[16px] tracking-tight text-white leading-tight">
              Symbion Platform
            </p>
            <p className="text-[12px] text-slate-300 mt-0.5">
              Industrial Symbiosis Ecosystem
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          <h2 className="text-[19px] sm:text-[21px] font-semibold leading-snug text-white">
            Clean Energy &amp; Circular Economy Decision Engine
          </h2>
          <p className="text-[12.5px] text-slate-200/90 leading-relaxed">
            Integrated platform connecting industrial waste and byproduct generators with bio-refining hubs and commercial off-takers to close resource deficits.
          </p>

          <div className="pt-4 space-y-3.5">
            {VALUE_POINTS.map((item) => (
              <div key={item.title} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-md bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-white leading-tight text-[13px]">
                    {item.title}
                  </p>
                  <p className="text-[11.5px] text-slate-200/80 leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-white shrink-0" />
          <span className="font-medium">256-bit SSL Encryption</span>
        </div>
        <span className="text-slate-300 text-[11px] whitespace-nowrap">
          I-SINERGIE 2026
        </span>
      </div>
    </div>
  );
}
