"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, MapPin, CheckCircle2 } from "lucide-react";

const GALLERY_ITEMS = [
  {
    src: "/images/pome-treatment-facility.jpg",
    alt: "Modern POME treatment facility with circular clarifier tank",
    label: "POME Treatment",
  },
  {
    src: "/images/bagasse-depot.jpg",
    alt: "Clean industrial bagasse and biomass depot",
    label: "Bagasse Depot",
  },
  {
    src: "/images/organic-fertilizer-line.jpg",
    alt: "Automated organic fertilizer production line",
    label: "Organic Fertilizer",
  },
];

export function MatchingEstimator() {
  return (
    <div className="lg:col-span-6 space-y-4">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1b5e3a] shrink-0" />
            <h3 className="text-[16px] font-bold text-slate-900">
              Symbiosis Matching Engine (Real-Time Estimator)
            </h3>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap shrink-0">
            Matching v2.4
          </span>
        </div>

        <p className="text-[12.5px] text-slate-600 leading-relaxed">
          Autonomous matching algorithm pairs organic-rich wet waste with cement kilns,
          captive biogas engines, and organic fertilizer producers along the industrial axis.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              OPTIMAL PATHWAY
            </span>
            <span className="text-[13.5px] font-bold text-slate-900 block mt-1">
              Anaerobic Digestion
            </span>
            <span className="text-[11px] text-slate-500 block mt-0.5">
              LNG Thermal Substitution
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              ESTIMATED OFFSET
            </span>
            <span className="text-[16px] font-bold text-[#1b5e3a] block mt-0.5">
              3,840 tCO₂e / yr
            </span>
            <span className="text-[11px] text-slate-500 block mt-0.5">
              ISO 14064 Compliant
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              COST EFFICIENCY
            </span>
            <span className="text-[16px] font-bold text-sky-800 block mt-0.5">
              42% OPEX Saved
            </span>
            <span className="text-[11px] text-slate-500 block mt-0.5">
              vs open lagoon aerators
            </span>
          </div>
        </div>

        <figure className="relative aspect-[16/6] min-h-44 overflow-hidden rounded-xl bg-slate-200">
          <Image
            src="/images/subang-eco-industrial-hub.jpg"
            alt="Aerial view of a clean eco-industrial wastewater and biogas hub in Subang"
            fill
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-col sm:flex-row sm:items-end justify-between gap-2 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-4 pb-4 pt-12 text-white">
            <span className="flex items-start gap-2 text-[12.5px] font-semibold leading-snug">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-200" />
              <span>Regional Hub: Subang Smartpolitan & Patimban Port Axis</span>
            </span>
            <span className="self-start sm:self-auto rounded-md bg-slate-950/70 px-2 py-1 text-[10.5px] font-semibold text-slate-100 whitespace-nowrap">
              25 km radius
            </span>
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {GALLERY_ITEMS.map((image) => (
            <figure
              key={image.src}
              className="group relative aspect-[16/7] sm:aspect-[4/3] overflow-hidden rounded-lg bg-slate-200"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-3 pb-2 pt-7 text-[11px] font-bold text-white">
                {image.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11.5px] text-slate-600 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#1b5e3a] shrink-0 mt-0.5" />
          <span>
            <strong>Telemetry Standard:</strong> Enter normalized daily or monthly average flows
            under regular operational conditions. High volatile solid organic streams are
            automatically routed to the GAIL continuous anaerobic reactor pool.
          </span>
        </div>
      </div>
    </div>
  );
}
