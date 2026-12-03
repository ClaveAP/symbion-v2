"use client";

import React from "react";
import { useUserSession } from "@/context/user-session-context";
import { Check, PlusCircle } from "lucide-react";
import { useInputData } from "@/components/input-data/use-input-data";
import { StatStrip } from "@/components/input-data/stat-strip";
import { IntakeForm } from "@/components/input-data/intake-form";
import { MatchingEstimator } from "@/components/input-data/matching-estimator";
import { PartnerTable } from "@/components/input-data/partner-table";
import { NetworkUpdates } from "@/components/input-data/network-updates";
import {
  PartnerDossierModal,
  NetworkUpdateModal,
} from "@/components/input-data/partner-modals";

export default function DataIntegrationHubPage() {
  const { isPartner, isAdmin } = useUserSession();
  const state = useInputData();

  const handleViewVerifiedStreams = () => {
    state.setSearchQuery("");
    state.setFilterStatus("verified");
    if (typeof window !== "undefined") {
      document
        .getElementById("partner-registry")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-10">
      {state.toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1b5e3a] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-[13px] border border-slate-700 animate-slideUp">
          <Check className="w-4 h-4 text-white shrink-0" />
          <span>{state.toastMessage}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Byproduct Intake & Registry
          </h1>
          <p className="text-[13.5px] text-slate-500">
            Register facility byproduct streams, inspect partner capacity, and verify industrial
            symbiosis matches.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isPartner && (
            <button
              type="button"
              onClick={state.autofillSubang}
              className="h-9 px-3.5 rounded-lg bg-[#1b5e3a] hover:bg-[#14482c] text-white text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              Autofill Subang Facility
            </button>
          )}
          <button
            type="button"
            onClick={handleViewVerifiedStreams}
            aria-pressed={state.filterStatus === "verified"}
            title="Jump to verified waste streams"
            className={`h-9 inline-flex items-center px-3 rounded-lg border text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b5e3a] ${
              state.filterStatus === "verified"
                ? "bg-emerald-50 border-[#1b5e3a] text-[#1b5e3a]"
                : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-emerald-50/70 hover:border-[#1b5e3a]/40 hover:text-[#1b5e3a]"
            }`}
          >
            {state.verifiedPartnerCount} Verified Streams
          </button>
          <a
            href="#form-section"
            className="h-9 bg-[#1b5e3a] text-white hover:bg-[#14482c] px-3.5 rounded-lg inline-flex items-center gap-1.5 text-[12.5px] font-medium transition-colors whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Register Stream</span>
          </a>
        </div>
      </div>

      <StatStrip
        partnerCount={state.partners.length}
        verifiedCount={state.verifiedPartnerCount}
      />

      <div id="form-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <IntakeForm
          companyName={state.companyName}
          setCompanyName={state.setCompanyName}
          sector={state.sector}
          setSector={state.setSector}
          wasteType={state.wasteType}
          setWasteType={state.setWasteType}
          volume={state.volume}
          setVolume={state.setVolume}
          unit={state.unit}
          setUnit={state.setUnit}
          currentTreatment={state.currentTreatment}
          setCurrentTreatment={state.setCurrentTreatment}
          coordinates={state.coordinates}
          setCoordinates={state.setCoordinates}
          editingPartnerId={state.editingPartnerId}
          onQuickType={state.handleQuickType}
          onReset={state.resetForm}
          onSubmit={state.handleFormSubmit}
        />
        <MatchingEstimator />
      </div>

      <PartnerTable
        partners={state.filteredPartners}
        totalPartners={state.partners.length}
        searchQuery={state.searchQuery}
        setSearchQuery={state.setSearchQuery}
        filterStatus={state.filterStatus}
        setFilterStatus={state.setFilterStatus}
        isPartner={isPartner}
        isAdmin={isAdmin}
        onVerifyStream={state.handleVerifyStream}
        onSelectPartner={state.setSelectedPartner}
        onEditPartner={state.handleEditPartner}
        onDownloadRegistry={state.handleDownloadRegistry}
      />

      <NetworkUpdates
        updates={state.filteredUpdates}
        totalCount={state.totalUpdatesCount}
        updateFilter={state.updateFilter}
        setUpdateFilter={state.setUpdateFilter}
        onSelectUpdate={state.setSelectedUpdate}
      />

      {state.selectedPartner && (
        <PartnerDossierModal
          partner={state.selectedPartner}
          onClose={() => state.setSelectedPartner(null)}
          onEdit={state.handleEditPartner}
        />
      )}

      {state.selectedUpdate && (
        <NetworkUpdateModal
          update={state.selectedUpdate}
          onClose={() => state.setSelectedUpdate(null)}
        />
      )}
    </div>
  );
}
