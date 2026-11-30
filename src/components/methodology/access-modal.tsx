"use client";

import React from "react";
import { Check, Copy, ExternalLink, Lock, Mail, X } from "lucide-react";
import { PAPER_CITATION } from "./data";

interface AccessModalProps {
  isOpen: boolean;
  copiedCitation: boolean;
  onClose: () => void;
  onCopyCitation: () => void;
}

export function AccessModal({
  isOpen,
  copiedCitation,
  onClose,
  onCopyCitation,
}: AccessModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-slate-900 text-white flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10.5px] font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30 whitespace-nowrap">
              <Lock className="w-3 h-3 text-amber-400" />
              Confidential Preprint • Under Peer Review
            </span>
            <h3 className="text-[17px] font-semibold text-white tracking-tight leading-snug">
              Symbion Research Paper &amp; Modeling Dossier
            </h3>
            <p className="text-[12px] text-slate-300">
              I-SINERGIE Malaysia 2026 Official Entry • IPB University
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[12px] text-slate-700 leading-relaxed space-y-2">
            <p>
              <strong>Notice of Confidentiality:</strong> The complete academic manuscript containing proprietary thermodynamic equations and empirical datasets is protected under competition embargo.
            </p>
            <p className="text-slate-600 text-[11.5px]">
              Competition jurors and academic reviewers can request full-text access directly from the lead researchers.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#1b5e3a]">
                Corresponding Author / PI
              </span>
              <span className="text-[10.5px] px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200 font-medium whitespace-nowrap">
                Lead Investigator
              </span>
            </div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-[14px] font-semibold text-slate-900">Zamzam Nurcahyo</h4>
                <p className="text-[11.5px] text-slate-600">
                  Department of Industrial Systems Engineering, IPB University
                </p>
                <p className="text-[11.5px] text-[#1b5e3a] mt-0.5">nczamzam@apps.ipb.ac.id</p>
              </div>
              <a
                href="mailto:nczamzam@apps.ipb.ac.id?subject=%5BSymbion%20v2.0%5D%20Academic%20Paper%20Access%20Request"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1b5e3a] hover:bg-[#14482c] text-white text-[12px] font-semibold transition-colors shrink-0 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Request via Email</span>
                <ExternalLink className="w-3 h-3 text-slate-200" />
              </a>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-500">
                Suggested Academic Citation (APA)
              </span>
              <button
                type="button"
                onClick={onCopyCitation}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1b5e3a] hover:text-[#14482c] transition-colors cursor-pointer"
              >
                {copiedCitation ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1b5e3a]" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Citation</span>
                  </>
                )}
              </button>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11.5px] text-slate-800 leading-relaxed select-all">
              {PAPER_CITATION}
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <span className="text-[11px] text-slate-500">
            Proprietary Academic Intellectual Property • Symbion v2.0
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[12px] font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
