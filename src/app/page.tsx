"use client";

import React from "react";
import Link from "next/link";
import { useSymbion } from "@/context/symbion-context";
import { ExecutiveSymbiosisGrid } from "@/components/interactive/executive-symbiosis-grid";
import { ProjectFeasibilityCard } from "@/components/interactive/project-feasibility-card";
import { GadarwaraStreamSummary, ImpactCard } from "@/components/dashboard/overview-cards";
import { formatCurrency } from "@/lib/currency";
import {
  ArrowRight,
  BookOpen,
  Droplets,
  Factory,
  Home,
  Leaf,
  MapPin,
  Recycle,
  Trees,
  TrendingUp,
  Zap,
} from "lucide-react";

export default function ExecutiveOverviewPage() {
  const { currentCase, scenario, currency, isJhiri } = useSymbion();

  const formattedGrossValue = formatCurrency(
    scenario.grossValue[currency],
    currency,
    true
  );

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Clean Page Header & KPI Overview */}
      <section className="space-y-6" aria-labelledby="overview-title">
        <div className="border-b border-slate-200/80 pb-5">
          <h1
            id="overview-title"
            className="text-[24px] sm:text-[30px] font-semibold tracking-tight leading-tight text-slate-900"
          >
            Industrial symbiosis impact, ready for decision
          </h1>
          <p className="mt-2 max-w-2xl text-[14px] leading-6 text-slate-500">
            Ex-ante evaluation of carbon reduction, material recovery, energy output, and regional economic value.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {currentCase.facility} — {currentCase.location}
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">•</span>
            <span>Decision model SYM-R9.4</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {isJhiri ? (
            <>
              <ImpactCard
                label="Carbon Reduction"
                value={scenario.avoidedCO2TonsYear.toLocaleString()}
                unit="tCO₂e / year"
                icon={Leaf}
                highlight
                description={
                  <div className="flex items-start gap-2">
                    <Trees className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      Equivalent to <strong className="font-semibold text-slate-900">27,500 trees</strong> or{" "}
                      <strong className="font-semibold text-slate-900">360 passenger cars</strong> annually.
                    </p>
                  </div>
                }
              />
              <ImpactCard
                label="Material Circulation"
                value={scenario.totalInputPerDay.toFixed(1)}
                unit="tons / day"
                icon={Recycle}
                description={
                  <div className="flex items-start gap-2">
                    <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      <strong className="font-semibold text-slate-900">88.33% capacity utilization</strong> (+65.6% relative gain) via mandi intake.
                    </p>
                  </div>
                }
              />
              <ImpactCard
                label="Clean Energy Yield"
                value={scenario.cbgProductionTonsYear.toLocaleString()}
                unit="tons CBG / year"
                icon={Zap}
                description={
                  <div className="flex items-start gap-2">
                    <Home className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      Yields <strong className="font-semibold text-slate-900">85,800 GJ/yr</strong> clean biomethane replacing fossil gas.
                    </p>
                  </div>
                }
              />
              <ImpactCard
                label="Economic Value"
                value={formattedGrossValue}
                unit="/ year"
                icon={TrendingUp}
                description={
                  <div className="flex items-start gap-2">
                    <Factory className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      Gross projected revenue across verified off-take channels under SATAT.
                    </p>
                  </div>
                }
              />
            </>
          ) : (
            <>
              <ImpactCard
                label="Unutilized Fly Ash"
                value="1,050,700"
                unit="tons / year"
                icon={Leaf}
                highlight
                description={
                  <div className="flex items-start gap-2">
                    <Trees className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      Surplus combustion fly ash in slurry dykes requiring secondary sinks.
                    </p>
                  </div>
                }
              />
              <ImpactCard
                label="Current Utilization"
                value="634,300"
                unit="tons / year"
                icon={Recycle}
                description={
                  <div className="flex items-start gap-2">
                    <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      <strong className="font-semibold text-slate-900">37.64% baseline absorption</strong> dispatched to regional PPC cement plants.
                    </p>
                  </div>
                }
              />
              <ImpactCard
                label="Surplus Gap Ratio"
                value="62.35"
                unit="% of output"
                icon={Zap}
                description={
                  <div className="flex items-start gap-2">
                    <Home className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      Opportunity gap for geopolymer bricks, road embankment, and precast concrete.
                    </p>
                  </div>
                }
              />
              <ImpactCard
                label="Total Generation"
                value="1.685M"
                unit="tons / year"
                icon={TrendingUp}
                description={
                  <div className="flex items-start gap-2">
                    <Factory className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <p>
                      Annual fly ash production across 2 × 800 MW super-critical boiler units.
                    </p>
                  </div>
                }
              />
            </>
          )}
        </div>
      </section>

      {isJhiri ? <ExecutiveSymbiosisGrid /> : <GadarwaraStreamSummary />}

      {/* Resilience & Investment Feasibility */}
      <section className="space-y-4" aria-labelledby="feasibility-title">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="feasibility-title" className="text-[18px] font-semibold text-slate-900">
              Resilience and investment feasibility
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Supply disruption simulation paired with the 94/100 Grade A+ investment assessment.
            </p>
          </div>
          <span className="text-[12.5px] font-semibold text-[#1b5e3a] shrink-0 whitespace-nowrap">
            Score 94/100 • Grade A+
          </span>
        </div>
        <ProjectFeasibilityCard />
      </section>

      {/* Clean Methodology Reference Card */}
      <section className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs md:flex-row md:items-center">
        <div className="max-w-2xl">
          <div className="text-[12px] font-medium text-slate-500">
            I-SINERGIE Malaysia 2026 • IPB University Research Prototype
          </div>
          <h2 className="mt-1 text-[17px] font-semibold text-slate-900">
            AI-driven decision support for resilient industrial symbiosis
          </h2>
          <p className="mt-1.5 text-[13px] leading-5 text-slate-500">
            Combines Knowledge Graph modeling, GNN gap closure, and Agent-Based Modeling to verify 70%–80% network retention under simulated shocks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:justify-end shrink-0">
          <div className="text-left md:text-right">
            <div className="text-[18px] font-bold text-[#1b5e3a] tabular-nums">70%–80%</div>
            <div className="text-[11.5px] text-slate-500">retention under shocks</div>
          </div>
          <Link
            href="/methodology"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-[13px] font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap"
          >
            <BookOpen className="h-4 w-4 text-[#1b5e3a]" />
            <span>View methodology</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        </div>
      </section>
    </div>
  );
}
