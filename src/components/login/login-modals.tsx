"use client";

import React from "react";
import { UserRole } from "@/context/user-session-context";
import { Building2, Check, HelpCircle, Mail, Phone, X } from "lucide-react";

interface LoginModalsProps {
  modalType: "none" | "support" | "forgot" | "register";
  selectedRole: UserRole;
  registerSuccess: boolean;
  regCompany: string;
  regEmail: string;
  onClose: () => void;
  onApplyDemo: () => void;
  onRegCompanyChange: (val: string) => void;
  onRegEmailChange: (val: string) => void;
  onRegisterSubmit: (e: React.FormEvent) => void;
}

export function LoginModals({
  modalType,
  registerSuccess,
  regCompany,
  regEmail,
  onClose,
  onApplyDemo,
  onRegCompanyChange,
  onRegEmailChange,
  onRegisterSubmit,
}: LoginModalsProps) {
  if (modalType === "none") return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
      {modalType === "support" && (
        <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#1b5e3a] flex items-center justify-center border border-slate-200">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-slate-900">Help &amp; Support</h3>
                <p className="text-[11px] text-slate-500">Department of Agroindustrial Technology, IPB University</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 text-[12.5px] text-slate-600">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#1b5e3a]" />
                <span>Symbion v2.0 Research Team</span>
              </div>
              <p className="text-[11.5px] text-slate-500">
                Developed by IPB University for the I-SINERGIE Malaysia 2026 International Competition.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-4 h-4 text-[#1b5e3a]" />
                <span>Email: <strong className="text-slate-900">symbion@apps.ipb.ac.id</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-[#1b5e3a]" />
                <span>Cluster Hotline: <strong className="text-slate-900">+62 251 8622-642</strong></span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      )}

      {modalType === "forgot" && (
        <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-[15px] font-semibold text-slate-900">Account Recovery &amp; Demo Access</h3>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[12.5px] text-slate-600 leading-relaxed">
            In this competition demonstration session, you can authenticate immediately using pre-configured credentials:
          </p>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[12px] space-y-2 text-slate-800">
            <div>
              <span className="text-[#1b5e3a] font-semibold block">1. Regional Partner:</span>
              <span>User: operator.subang@symbion.id</span><br />
              <span>Pass: IndustrialSymbiosis2026!</span>
            </div>
            <div className="pt-1.5 border-t border-slate-200">
              <span className="text-[#1b5e3a] font-semibold block">2. Estate Administrator:</span>
              <span>User: admin.estate@symbion.id</span><br />
              <span>Pass: MasterCluster2026!</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onApplyDemo}
            className="w-full py-2.5 rounded-xl bg-[#1b5e3a] text-white text-xs font-semibold hover:bg-[#14482c] transition-colors cursor-pointer"
          >
            Apply Demo Credentials
          </button>
        </div>
      )}

      {modalType === "register" && (
        <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-[15px] font-semibold text-slate-900">New Partner Access Application</h3>
              <p className="text-[11.5px] text-slate-500">Integrate a new facility into the circular symbiosis network</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {registerSuccess ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <div className="w-10 h-10 rounded-lg bg-[#1b5e3a] text-white flex items-center justify-center mx-auto shadow-xs">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="font-semibold text-slate-900 text-[13.5px]">Application Submitted Successfully</div>
              <p className="text-[12px] text-slate-600">
                The Estate Administrator team will audit your industrial profile and byproduct stream compatibility.
              </p>
            </div>
          ) : (
            <form onSubmit={onRegisterSubmit} className="space-y-3 text-[12px]">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company / Facility Name *</label>
                <input
                  type="text"
                  required
                  value={regCompany}
                  onChange={(e) => onRegCompanyChange(e.target.value)}
                  placeholder="e.g. PT Sawit Subang Makmur"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:border-[#1b5e3a] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Coordinator Email *</label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => onRegEmailChange(e.target.value)}
                  placeholder="contact@facility.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:border-[#1b5e3a] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Primary Byproduct Stream</label>
                <input
                  type="text"
                  placeholder="e.g. POME, EFB, Mandi Organic Waste, Fly Ash"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:border-[#1b5e3a] focus:outline-none"
                />
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#1b5e3a] hover:bg-[#14482c] text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer"
                >
                  Submit Access Request
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
