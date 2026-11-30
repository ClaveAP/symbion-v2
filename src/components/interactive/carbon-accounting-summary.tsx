"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { useSymbion } from "@/context/symbion-context";
import { formatCurrency } from "@/lib/currency";
import { Activity, CheckCircle2, Gauge, Leaf } from "lucide-react";
import { ImpactMetricsRow } from "./carbon-accounting/impact-metrics-row";
import { PidFlowJhiri } from "./carbon-accounting/pid-flow-jhiri";
import { PidFlowGadarwara } from "./carbon-accounting/pid-flow-gadarwara";
import { FeasibilityChecklist } from "./carbon-accounting/feasibility-checklist";
import { WasteStreamsList } from "./carbon-accounting/waste-streams-list";

export function CarbonAccountingSummary() {
  const { currency, scenario, isJhiri, currentCase, selectedAlpha } = useSymbion();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const formattedGrossValue = formatCurrency(
    scenario.grossValue[currency],
    currency,
    true
  );

  const alphaPct = (selectedAlpha * 100).toFixed(0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleDownloadPdf = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleSubmitPartnership = () => {
    if (typeof window !== "undefined") {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#1b5e3a", "#334155", "#64748b"],
      });
    }
    showToast("Partnership dossier submitted to the Eco-Industrial Park Authority!");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner & Circularity Score */}
      <div className="rounded-xl bg-white p-5 sm:p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <h2 className="text-[20px] sm:text-[22px] font-semibold text-slate-900 tracking-tight leading-tight">
              Executive Carbon &amp; Environmental Accounting
            </h2>
            <p className="text-[13.5px] text-slate-500 leading-relaxed">
              Ex-ante valuation of industrial and municipal residue valorization into clean biomethane, bio-fertilizers, and fossil emission displacement.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-[#1b5e3a] border border-slate-200">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 font-medium block">
                  Circularity Index
                </span>
                <span className="text-[18px] font-bold text-[#1b5e3a] leading-tight tabular-nums">
                  88.33% Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImpactMetricsRow
        scenario={scenario}
        formattedGrossValue={formattedGrossValue}
      />

      {/* Industrial Process Flow Strip (P&ID Specification) */}
      <div className="rounded-xl bg-white p-5 sm:p-6 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-slate-500 text-[11.5px] font-medium">
              <Activity className="w-3.5 h-3.5 text-[#1b5e3a]" />
              {isJhiri ? "Anaerobic Biomethanation & Nutrient P&ID" : "Pozzolanic Classification & Geopolymer P&ID"}
            </div>
            <h3 className="text-[18px] font-semibold text-slate-900 mt-1">
              {isJhiri
                ? "Continuous Biochemical Transformation & Gas Upgrading Flow"
                : "Supercritical Fly Ash Classification & Pozzolanic Valorization"}
            </h3>
            <p className="text-[13px] text-slate-500 mt-0.5">
              {isJhiri
                ? `Stoichiometric material balance for ${currentCase.facility} from segregated wet municipal waste through CSTR anaerobic digestion to CGD grid injection.`
                : `Electrostatic dry capture, cementitious clinker replacement, and alkali-activated geopolymerization matrix for ${currentCase.facility}.`}
            </p>
          </div>
          <span className="self-start sm:self-center shrink-0 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[11.5px] font-medium border border-slate-200 flex items-center gap-1.5 whitespace-nowrap">
            <Gauge className="w-3.5 h-3.5 text-[#1b5e3a]" />
            {isJhiri ? "CSTR Digestion • CH₄ ≥ 90%" : "Class F Ash • IS 3812"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {isJhiri ? (
            <PidFlowJhiri
              scenario={scenario}
              alphaPct={alphaPct}
              formattedGrossValue={formattedGrossValue}
            />
          ) : (
            <PidFlowGadarwara alphaPct={alphaPct} />
          )}
        </div>
      </div>

      {/* Bottom Grid: Feasibility Notes & 5 Identified Waste Streams */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <FeasibilityChecklist
          onDownloadPdf={handleDownloadPdf}
          onSubmitPartnership={handleSubmitPartnership}
        />
        <WasteStreamsList />
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 max-w-md bg-white border border-slate-300 shadow-xl rounded-xl p-4 flex items-center gap-3 z-50">
          <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#1b5e3a] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-[#1b5e3a]" />
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-slate-900">
              System Notification
            </div>
            <div className="text-[12px] text-slate-600 mt-0.5">{toastMessage}</div>
          </div>
        </div>
      )}
    </div>
  );
}
