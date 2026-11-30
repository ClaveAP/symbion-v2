"use client";

import React from "react";
import { Building2, MapPin, RotateCcw, Check } from "lucide-react";

interface IntakeFormProps {
  companyName: string;
  setCompanyName: (val: string) => void;
  sector: string;
  setSector: (val: string) => void;
  wasteType: string;
  setWasteType: (val: string) => void;
  volume: string;
  setVolume: (val: string) => void;
  unit: string;
  setUnit: (val: string) => void;
  currentTreatment: string;
  setCurrentTreatment: (val: string) => void;
  coordinates: string;
  setCoordinates: (val: string) => void;
  editingPartnerId: string | null;
  onQuickType: (type: string) => void;
  onReset: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

const QUICK_TAGS = [
  { label: "Municipal Wet Waste", value: "Segregated Municipal Wet Waste" },
  { label: "Mandi Residue", value: "Agri-Mandi Vegetable Waste" },
  { label: "Fly Ash", value: "Pulverized Coal Fly Ash" },
];

const DISPOSAL_OPTIONS = [
  "Open Lagoon",
  "Landfill Disposal",
  "Third-Party Hauling",
  "Unmanaged / No Solution",
];

export function IntakeForm({
  companyName,
  setCompanyName,
  sector,
  setSector,
  wasteType,
  setWasteType,
  volume,
  setVolume,
  unit,
  setUnit,
  currentTreatment,
  setCurrentTreatment,
  coordinates,
  setCoordinates,
  editingPartnerId,
  onQuickType,
  onReset,
  onSubmit,
}: IntakeFormProps) {
  return (
    <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#1b5e3a] shrink-0" />
          <h2 className="text-[16px] font-bold text-slate-900">
            Register New Industrial Waste Stream
          </h2>
        </div>
        <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 whitespace-nowrap shrink-0">
          STEP 1/2
        </span>
      </div>

      <p className="text-[12.5px] text-slate-500 leading-snug">
        Input facility parameters to automatically match chemical, thermal, and spatial profiles
        with prospective industrial sinks in Ranchi & Gadarwara.
      </p>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1">
            Company / Facility Name <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Ranchi Municipal Waste Logistics"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:border-[#1b5e3a]"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1">
            Industrial Sector <span className="text-rose-600">*</span>
          </label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            required
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:border-[#1b5e3a] bg-white"
          >
            <option value="">Select Industrial Classification</option>
            <option value="Municipal Solid Waste">Municipal Solid Waste (Urban Wet Waste)</option>
            <option value="Agricultural Wholesale Market">
              Agricultural Wholesale Market (Mandi)
            </option>
            <option value="Thermal Power Generation">
              Thermal Power Generation (Coal Fly Ash)
            </option>
            <option value="Bio-Fertilizer Processing">Bio-Fertilizer Processing (FOM)</option>
            <option value="Agro-Industry & Sugar">Agro-Industry & Biomass Processing</option>
            <option value="Livestock & Dairy Farming">Livestock & Dairy Farming</option>
          </select>
        </div>

        <div>
          <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1">
            Waste Stream Type <span className="text-rose-600">*</span>
          </label>
          <input
            type="text"
            value={wasteType}
            onChange={(e) => setWasteType(e.target.value)}
            placeholder="e.g. Segregated Wet Waste, Mandi Residue, Coal Fly Ash"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:border-[#1b5e3a]"
          />
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-[11px] text-slate-400">Quick tags:</span>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag.value}
                type="button"
                onClick={() => onQuickType(tag.value)}
                className="px-2.5 py-0.5 rounded-md bg-slate-100 hover:bg-[#1b5e3a] hover:text-white text-[11px] font-semibold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7">
            <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1">
              Monthly Output Volume <span className="text-rose-600">*</span>
            </label>
            <input
              type="number"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              placeholder="5000"
              required
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-900 focus:outline-none focus:border-[#1b5e3a]"
            />
          </div>
          <div className="col-span-5">
            <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1">
              Unit <span className="text-rose-600">*</span>
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:border-[#1b5e3a] bg-white"
            >
              <option value="m³/mo">m³ / month</option>
              <option value="t/mo">Tons / month</option>
              <option value="kg/mo">kg / month</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1.5">
            Current Disposal Practice <span className="text-rose-600">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
            {DISPOSAL_OPTIONS.map((opt) => (
              <label
                key={opt}
                className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                  currentTreatment === opt
                    ? "border-[#1b5e3a] bg-slate-50 font-semibold text-slate-900"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="treatment"
                  checked={currentTreatment === opt}
                  onChange={() => setCurrentTreatment(opt)}
                  className="accent-[#1b5e3a]"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11.5px] font-bold text-slate-700 uppercase mb-1">
            Facility GPS Coordinates & Notes (Optional)
          </label>
          <div className="relative">
            <input
              type="text"
              value={coordinates}
              onChange={(e) => setCoordinates(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-[12.5px] text-slate-700 focus:outline-none focus:border-[#1b5e3a]"
            />
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-[12.5px] font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="submit"
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#1b5e3a] hover:bg-[#144a2d] text-white text-[13px] font-bold shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>
              {editingPartnerId
                ? "Update Facility & Re-run Match"
                : "Save & Execute Symbiosis Match"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
