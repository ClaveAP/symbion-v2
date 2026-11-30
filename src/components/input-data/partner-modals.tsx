"use client";

import React from "react";
import { X } from "lucide-react";
import { IndustrialPartner, NetworkUpdate } from "./types";

interface PartnerDossierModalProps {
  partner: IndustrialPartner;
  onClose: () => void;
  onEdit: (partner: IndustrialPartner) => void;
}

export function PartnerDossierModal({
  partner,
  onClose,
  onEdit,
}: PartnerDossierModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/35 p-4 flex items-center justify-center"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="partner-dossier-title"
        className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-slate-200 p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[10.5px] uppercase font-bold text-[#1b5e3a]">
              Facility dossier
            </span>
            <h2
              id="partner-dossier-title"
              className="text-[17px] font-bold text-slate-900 mt-1 leading-snug"
            >
              {partner.name}
            </h2>
            <p className="text-[12px] text-slate-500 mt-1">{partner.location}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close facility dossier"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-5 text-[12px]">
          <div>
            <dt className="font-semibold text-slate-400">Primary waste stream</dt>
            <dd className="mt-1 font-bold text-slate-900">{partner.wasteType}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-400">Verified output</dt>
            <dd className="mt-1 font-bold text-slate-900">{partner.volume}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-400">Technical specification</dt>
            <dd className="mt-1 text-slate-700">{partner.specification}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-400">Verification status</dt>
            <dd className="mt-1 font-bold text-slate-900">{partner.verificationStatus}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-400">Current disposal</dt>
            <dd className="mt-1 text-slate-700">{partner.currentDisposal}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-400">Symbion pathway</dt>
            <dd className="mt-1 font-bold text-[#1b5e3a]">{partner.recommendedSolution}</dd>
          </div>
        </dl>

        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-[12px] font-semibold hover:bg-slate-100 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onEdit(partner);
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-[#1b5e3a] text-white text-[12px] font-bold hover:bg-[#144a2d] cursor-pointer"
          >
            Edit facility
          </button>
        </div>
      </section>
    </div>
  );
}

interface NetworkUpdateModalProps {
  update: NetworkUpdate;
  onClose: () => void;
}

export function NetworkUpdateModal({ update, onClose }: NetworkUpdateModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/35 p-4 flex items-center justify-center"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="network-update-title"
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10.5px] uppercase font-bold text-[#1b5e3a]">
              Demo {update.category} Bulletin
            </span>
            <h2
              id="network-update-title"
              className="text-[17px] font-bold text-slate-900 mt-2 leading-snug"
            >
              {update.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close update details"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[13px] text-slate-600 mt-4 leading-relaxed">{update.summary}</p>
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <span className="text-[11px] text-slate-400">{update.timestamp}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#1b5e3a] text-white text-[12px] font-bold hover:bg-[#144a2d] cursor-pointer"
          >
            Mark as read
          </button>
        </div>
      </section>
    </div>
  );
}
