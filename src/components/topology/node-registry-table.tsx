"use client";

import React from "react";
import { ScenarioCalculation } from "@/types/symbion";
import { CheckCircle2, Info, Layers, Sparkles } from "lucide-react";

interface NodeRegistryTableProps {
  isJhiri: boolean;
  scenario: ScenarioCalculation;
  selectedAlpha: number;
}

export function NodeRegistryTable({
  isJhiri,
  scenario,
  selectedAlpha,
}: NodeRegistryTableProps) {
  return (
    <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4.5 h-4.5 text-[#1b5e3a]" />
          <h2 className="text-[16px] font-semibold text-slate-900">
            Industrial Nodes &amp; Stream Registry
          </h2>
        </div>
        <span className="text-[12px] font-medium text-slate-500">
          Mass Balance Verified
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[12.5px] border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-[11.5px] text-slate-600 font-semibold">
              <th className="py-2.5 px-3">Node Classification</th>
              <th className="py-2.5 px-3">Industrial Actor</th>
              <th className="py-2.5 px-3">Material Stream</th>
              <th className="py-2.5 px-3">Nominal Rate</th>
              <th className="py-2.5 px-3">Symbiosis Condition</th>
              <th className="py-2.5 px-3">Audit Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isJhiri ? (
              <>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-medium text-slate-700">Inflow Source A</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    Ranchi Municipal Corp (RMC)
                  </td>
                  <td className="py-3 px-3 text-slate-600">Segregated Wet Organic Waste</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 tabular-nums">
                    80.0 t/day
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                      Baseline Existing
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#1b5e3a] font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified [FACT]
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 bg-slate-50/50">
                  <td className="py-3 px-3 font-semibold text-[#1b5e3a]">Inflow Source B</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    Agro &amp; Market Agro-Processing
                  </td>
                  <td className="py-3 px-3 text-slate-600">Agro-residues &amp; Mandi Waste</td>
                  <td className="py-3 px-3 font-semibold text-[#1b5e3a] tabular-nums">
                    +{scenario.additionalSupplyPerDay} t/day
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-800 border border-slate-200 font-semibold whitespace-nowrap">
                      α = {(selectedAlpha * 100).toFixed(0)}% Symbiosis
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#1b5e3a] font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Sparkles className="w-3.5 h-3.5 text-[#1b5e3a]" />
                      Modeled [ASSUMPTION]
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50 bg-slate-50/40">
                  <td className="py-3 px-3 font-semibold text-[#1b5e3a]">Central Hub</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    GAIL Jhiri CBG Facility
                  </td>
                  <td className="py-3 px-3 text-slate-600">Total Intake &amp; Digestion</td>
                  <td className="py-3 px-3 font-semibold text-slate-900 tabular-nums">
                    {scenario.totalInputPerDay} t/day
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-sky-50 text-sky-800 border border-sky-200 font-semibold whitespace-nowrap">
                      {scenario.utilizationPct}% Utilization
                    </span>
                  </td>
                  <td className="py-3 px-3 text-sky-700 font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Operational Hub
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-medium text-slate-700">Off-take Sink A</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    City Gas Distribution (CGD) Network
                  </td>
                  <td className="py-3 px-3 text-slate-600">Compressed Biogas (CBG 95% CH₄)</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 tabular-nums">
                    {scenario.cbgProductionPerDay} t/day ({scenario.cbgProductionTonsYear} t/yr)
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                      Energy Off-take
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#1b5e3a] font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      SATAT Verified
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-medium text-slate-700">Off-take Sink B</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    Regional Agricultural Cooperatives
                  </td>
                  <td className="py-3 px-3 text-slate-600">Fermented Organic Manure (FOM)</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 tabular-nums">
                    {scenario.fomProductionPerDay} t/day ({scenario.fomProductionTonsYear} t/yr)
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                      Bio-fertilizer
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#1b5e3a] font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Bio-fertilizer Standard
                    </span>
                  </td>
                </tr>
              </>
            ) : (
              <>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-medium text-slate-700">Generator</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    NTPC Gadarwara STPS (2x800MW)
                  </td>
                  <td className="py-3 px-3 text-slate-600">Combustion Pulverized Fly Ash</td>
                  <td className="py-3 px-3 font-semibold text-slate-800 tabular-nums">
                    1,685,000 t/year
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-rose-50 text-rose-800 border border-rose-200 whitespace-nowrap">
                      Thermal Byproduct
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#1b5e3a] font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified [FACT]
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-medium text-slate-700">Active User</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    Regional Cement Manufacturers
                  </td>
                  <td className="py-3 px-3 text-slate-600">Pozzolana Cement Blending</td>
                  <td className="py-3 px-3 font-semibold text-[#1b5e3a] tabular-nums">
                    634,300 t/year
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-800 border border-slate-200 font-medium whitespace-nowrap">
                      37.64% Utilized
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#1b5e3a] font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Certified Sink
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50 bg-amber-50/30">
                  <td className="py-3 px-3 font-semibold text-amber-800">Orphan Stream</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    On-site Ash Slurry Pond (Lagoon)
                  </td>
                  <td className="py-3 px-3 text-slate-600">Unutilized Balance (Disposal Risk)</td>
                  <td className="py-3 px-3 font-semibold text-amber-700 tabular-nums">
                    1,050,700 t/year
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[11px] bg-amber-100 text-amber-800 border border-amber-300 font-semibold whitespace-nowrap">
                      62.35% Unutilized
                    </span>
                  </td>
                  <td className="py-3 px-3 text-amber-700 font-medium">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Info className="w-3.5 h-3.5" />
                      Requires Sinks
                    </span>
                  </td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
