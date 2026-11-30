"use client";

import React, { useState } from "react";
import { Binary, FileText, GitBranch, Scale } from "lucide-react";
import { PAPER_CITATION } from "@/components/methodology/data";
import { PaperHeader } from "@/components/methodology/paper-header";
import { FlowchartTab } from "@/components/methodology/flowchart-tab";
import { CasesTab } from "@/components/methodology/cases-tab";
import { EquationsTab } from "@/components/methodology/equations-tab";
import { ReferencesTab } from "@/components/methodology/references-tab";
import { AccessModal } from "@/components/methodology/access-modal";

export default function MethodologyPage() {
  const [activeTab, setActiveTab] = useState<"flowchart" | "cases" | "equations" | "references">("flowchart");
  const [frameworkView, setFrameworkView] = useState<"all" | "ai">("all");
  const [showAccessModal, setShowAccessModal] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);

  const handleCopyCitation = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PAPER_CITATION);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2500);
    }
  };

  return (
    <div className="space-y-8">
      <PaperHeader onRequestAccess={() => setShowAccessModal(true)} />

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs text-[12.5px] font-medium">
        <button
          type="button"
          onClick={() => setActiveTab("flowchart")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "flowchart"
              ? "bg-[#1b5e3a] text-white font-semibold"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <GitBranch className="w-4 h-4" />
          <span>Figure 1: Flowchart &amp; AI Pillars</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("cases")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "cases"
              ? "bg-[#1b5e3a] text-white font-semibold"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>Empirical Cases</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("equations")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "equations"
              ? "bg-[#1b5e3a] text-white font-semibold"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <Binary className="w-4 h-4" />
          <span>Equations &amp; Constants</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("references")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === "references"
              ? "bg-[#1b5e3a] text-white font-semibold"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Literature Citations (8)</span>
        </button>
      </div>

      {activeTab === "flowchart" && (
        <FlowchartTab
          frameworkView={frameworkView}
          onFrameworkViewChange={setFrameworkView}
        />
      )}
      {activeTab === "cases" && <CasesTab />}
      {activeTab === "equations" && <EquationsTab />}
      {activeTab === "references" && <ReferencesTab />}

      <AccessModal
        isOpen={showAccessModal}
        copiedCitation={copiedCitation}
        onClose={() => setShowAccessModal(false)}
        onCopyCitation={handleCopyCitation}
      />
    </div>
  );
}
