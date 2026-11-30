"use client";

import React from "react";
import Image from "next/image";
import { Award, GitBranch, Sparkles } from "lucide-react";
import { FRAMEWORK_STEPS } from "./data";

interface FlowchartTabProps {
  frameworkView: "all" | "ai";
  onFrameworkViewChange: (view: "all" | "ai") => void;
}

export function FlowchartTab({
  frameworkView,
  onFrameworkViewChange,
}: FlowchartTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Diagram Viewer */}
      <div className="lg:col-span-6 bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-[#1b5e3a]" />
            <h2 className="text-[14.5px] font-semibold text-slate-900">
              Figure 1: Symbion Decision-Support Framework
            </h2>
          </div>
          <span className="text-[11px] text-slate-600 font-medium bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200 whitespace-nowrap">
            Empirical Architecture
          </span>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden">
          <Image
            src="/images/edigest_figure1.png"
            alt="Figure 1: Symbion Decision-Support Framework Flowchart"
            width={1120}
            height={750}
            priority
            className="w-full h-auto max-h-[620px] object-contain rounded-lg border border-slate-200 bg-white"
          />
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[12px] text-slate-600 leading-snug space-y-2">
          <div>
            <strong>Flowchart Source:</strong> Zamzam Nurcahyo et al. (2026), <em>Symbion: AI-Driven Decision Support for Resilient Industrial Symbiosis</em>.
          </div>
          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 font-medium">
            <span className="text-amber-700">1. Input Data</span>
            <span className="text-sky-700">2. KG (AI 1)</span>
            <span className="text-purple-700">3. Gap Analysis</span>
            <span className="text-indigo-700">4. GNN (AI 2)</span>
            <span className="text-[#1b5e3a]">5. GA (AI 3)</span>
            <span className="text-rose-700">6. ABM (AI 4)</span>
            <span className="text-teal-700">7. Symbiosis Report</span>
          </div>
        </div>
      </div>

      {/* Right: Methodology Stages & 4 Algorithmic AI Pillars */}
      <div className="lg:col-span-6 space-y-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-[15px] font-semibold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#1b5e3a]" />
            <span>The Core Scientific Paradigm Shift</span>
          </h3>
          <p className="text-[12.5px] text-slate-600 leading-relaxed">
            Existing digital symbiosis platforms mainly match companies already registered within a network and rarely test how fluctuating supply affects long-term viability. Symbion shifts industrial symbiosis from <strong>passive resource matchmaking</strong> to <strong>proactive ecosystem design</strong>.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-1 text-[12px]">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block text-[11px]">World Bank Benchmark</span>
              <strong className="text-slate-900 text-[14px]">438 Parks</strong>
              <span className="text-slate-500 block text-[11px]">Only 57.5% circular</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block text-[11px]">EU/UK Waste Heat</span>
              <strong className="text-[#1b5e3a] text-[14px]">221.32 TWh/yr</strong>
              <span className="text-slate-500 block text-[11px]">Untapped potential</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-[14.5px] font-semibold text-slate-900 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-[#1b5e3a]" />
                <span>Flowchart Breakdown (Steps 1–7)</span>
              </h3>
              <p className="text-[11.5px] text-slate-500">
                Sequential 1:1 mapping with the decision-support stages
              </p>
            </div>

            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-[11.5px] font-medium">
              <button
                type="button"
                onClick={() => onFrameworkViewChange("all")}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  frameworkView === "all"
                    ? "bg-white text-slate-900 font-semibold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                All 7 Steps
              </button>
              <button
                type="button"
                onClick={() => onFrameworkViewChange("ai")}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  frameworkView === "ai"
                    ? "bg-[#1b5e3a] text-white font-semibold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                4 AI Pillars
              </button>
            </div>
          </div>

          {frameworkView === "ai" && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-[12px] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1b5e3a] shrink-0" />
              <span>
                <strong>4 Core AI Pillars:</strong> Knowledge Graph (Step 2), GNN (Step 4), Genetic Algorithm (Step 5), and ABM (Step 6).
              </span>
            </div>
          )}

          <div className="space-y-3">
            {FRAMEWORK_STEPS.filter((s) => (frameworkView === "ai" ? s.isAiPillar : true)).map((step) => (
              <div
                key={step.stepNumber}
                className={`p-4 rounded-xl border transition-all space-y-1.5 ${
                  step.isAiPillar
                    ? "bg-white border-slate-200"
                    : "bg-slate-50/70 border-slate-200/80"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-[11px] border shrink-0 ${step.codeBadge}`}
                    >
                      {step.code}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[13px] font-semibold text-slate-900 leading-snug">
                        {step.stepNumber}. {step.title}
                      </h4>
                      <span className="text-[11px] italic text-slate-500 block">
                        Flowchart Reference: &ldquo;{step.flowchartLabel}&rdquo;
                      </span>
                    </div>
                  </div>

                  {step.isAiPillar ? (
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-[#1b5e3a] border border-slate-200 whitespace-nowrap shrink-0">
                      <Sparkles className="w-3 h-3 text-[#1b5e3a]" />
                      <span>{step.badge}</span>
                    </span>
                  ) : (
                    <span className={`text-[10.5px] font-medium px-2 py-0.5 rounded-md border whitespace-nowrap shrink-0 ${step.badgeClass}`}>
                      {step.badge}
                    </span>
                  )}
                </div>

                <p className="text-[12px] text-slate-600 leading-relaxed pl-[42px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
