"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ImpactCardProps {
  label: string;
  value: string;
  unit: string;
  description: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}

export function ImpactCard({
  label,
  value,
  unit,
  description,
  icon: Icon,
  highlight = false,
}: ImpactCardProps) {
  return (
    <article
      className={cn(
        "flex min-h-[196px] flex-col justify-between rounded-xl border bg-white p-5 sm:p-6 shadow-xs transition-colors",
        highlight ? "border-slate-300" : "border-slate-200/90"
      )}
    >
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="text-[12px] font-semibold text-slate-600">
            {label}
          </span>
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700"
            aria-hidden="true"
          >
            <Icon className="h-4.5 w-4.5" />
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <strong
            className={cn(
              "text-[26px] sm:text-[30px] font-bold leading-none tabular-nums tracking-tight",
              highlight ? "text-[#1b5e3a]" : "text-slate-900"
            )}
          >
            {value}
          </strong>
          <span className="text-[13px] font-medium text-slate-500">{unit}</span>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-3.5 text-[12.5px] leading-5 text-slate-600">
        {description}
      </div>
    </article>
  );
}

export function GadarwaraStreamSummary() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <h2 className="text-[18px] font-semibold text-slate-900 tracking-tight">
            NTPC Gadarwara Combustion Fly Ash Allocation Stream
          </h2>
          <p className="text-[13px] text-slate-500">
            1.685M t/year generation balance routed between baseline cement manufacturing and unutilized slurry pond reclamation.
          </p>
        </div>
        <Link
          href="/topology"
          className="inline-flex h-10 items-center gap-2 px-4 rounded-lg bg-[#1b5e3a] text-white text-[13px] font-medium hover:bg-[#14482c] transition-colors shrink-0 whitespace-nowrap self-start sm:self-center"
        >
          <span>Explore Bipartite Canvas</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <span className="text-[11.5px] font-medium text-slate-500">Primary Generator</span>
          <div className="text-[16px] font-semibold text-slate-900">NTPC Gadarwara STPS</div>
          <div className="text-[12.5px] text-slate-500">2 × 800 MW Super-critical Boilers</div>
          <div className="text-[20px] font-bold text-slate-900 tabular-nums pt-2 border-t border-slate-200">
            1,685,000 t/yr
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
          <span className="text-[11.5px] font-medium text-slate-500">Baseline Cement Off-Take</span>
          <div className="text-[16px] font-semibold text-slate-900">PPC Cement Blending</div>
          <div className="text-[12.5px] text-slate-500">37.64% Baseline Absorption</div>
          <div className="text-[20px] font-bold text-slate-900 tabular-nums pt-2 border-t border-slate-100">
            634,300 t/yr
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
          <span className="text-[11.5px] font-medium text-slate-500">Unutilized Surplus Sinks</span>
          <div className="text-[16px] font-semibold text-slate-900">Geopolymer &amp; Civil Works</div>
          <div className="text-[12.5px] text-amber-700 font-medium">62.35% Surplus to Divert</div>
          <div className="text-[20px] font-bold text-slate-900 tabular-nums pt-2 border-t border-slate-100">
            1,050,700 t/yr
          </div>
        </div>
      </div>
    </section>
  );
}
