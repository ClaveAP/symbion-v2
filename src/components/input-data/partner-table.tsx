"use client";

import React from "react";
import { Search, Download, Sparkles, Check, Eye, Edit2 } from "lucide-react";
import { IndustrialPartner } from "./types";

interface PartnerTableProps {
  partners: IndustrialPartner[];
  totalPartners: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filterStatus: string;
  setFilterStatus: (s: string) => void;
  isPartner: boolean;
  isAdmin: boolean;
  onVerifyStream: (id: string, name: string) => void;
  onSelectPartner: (partner: IndustrialPartner) => void;
  onEditPartner: (partner: IndustrialPartner) => void;
  onDownloadRegistry: () => void;
}

export function PartnerTable({
  partners,
  totalPartners,
  searchQuery,
  setSearchQuery,
  filterStatus,
  setFilterStatus,
  isPartner,
  isAdmin,
  onVerifyStream,
  onSelectPartner,
  onEditPartner,
  onDownloadRegistry,
}: PartnerTableProps) {
  return (
    <div
      id="partner-registry"
      className="scroll-mt-24 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-[16px] font-bold text-slate-900 tracking-tight">
            Registered Industrial Partners & Symbiosis Status
          </h2>
          <p className="text-[12px] text-slate-500 mt-0.5">
            Seeded implementation preview of byproduct generators and matched circular receivers.
            Replace demo records with validated API data in production.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <label htmlFor="partner-search" className="sr-only">
              Search partner registry
            </label>
            <input
              id="partner-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facility, waste..."
              className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-[12px] text-slate-800 focus:outline-none focus:border-[#1b5e3a]"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <label htmlFor="partner-status" className="sr-only">
            Filter by verification status
          </label>
          <select
            id="partner-status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[12px] text-slate-700 bg-white focus:outline-none focus:border-[#1b5e3a]"
          >
            <option value="all">All Verification States</option>
            {isPartner && <option value="my_facility">My Facility Streams (Partner)</option>}
            <option value="verified">Verified</option>
            <option value="pending survey">Pending Survey</option>
            <option value="active">Active</option>
          </select>

          <button
            type="button"
            onClick={onDownloadRegistry}
            aria-label="Download partner registry as CSV"
            title="Download partner registry as CSV"
            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[12.5px] border-collapse">
          <thead>
            <tr className="bg-slate-100/75 text-slate-600 text-[11px] uppercase tracking-wider border-b border-slate-200">
              <th className="py-3 px-3.5">Facility & Location</th>
              <th className="py-3 px-3.5">Primary Waste Stream</th>
              <th className="py-3 px-3.5">Output Volume</th>
              <th className="py-3 px-3.5">Current Disposal</th>
              <th className="py-3 px-3.5">Symbion Matched Pathway</th>
              <th className="py-3 px-3.5">Status</th>
              <th className="py-3 px-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {partners.map((item) => {
              const isSubangPartnerStream =
                item.name.toLowerCase().includes("sawit") ||
                item.name.toLowerCase().includes("subang") ||
                item.location.toLowerCase().includes("subang");

              return (
                <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-3.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-slate-900 text-[12.5px]">
                        {item.name}
                      </span>
                      {isPartner && isSubangPartnerStream && (
                        <span className="px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-[#1b5e3a] border border-slate-200 whitespace-nowrap">
                          My Stream
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                      {item.location}
                    </div>
                  </td>
                  <td className="py-3 px-3.5">
                    <div className="font-semibold text-slate-800 text-[12.5px]">
                      {item.wasteType}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{item.specification}</div>
                  </td>
                  <td className="py-3 px-3.5 font-bold text-slate-900 text-[12px] whitespace-nowrap">
                    {item.volume}
                  </td>
                  <td className="py-3 px-3.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap ${item.disposalTagClass}`}
                    >
                      {item.currentDisposal}
                    </span>
                  </td>
                  <td className="py-3 px-3.5">
                    <span className="text-[12px] font-semibold text-[#1b5e3a] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.recommendedSolution}</span>
                    </span>
                  </td>
                  <td className="py-3 px-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 ${item.badgeClass}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                      <span>{item.verificationStatus}</span>
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5 text-slate-400">
                      {isAdmin && item.verificationStatus !== "Verified" && (
                        <button
                          type="button"
                          onClick={() => onVerifyStream(item.id, item.name)}
                          className="px-2.5 py-1 rounded-md bg-[#1b5e3a] hover:bg-[#144a2d] text-white text-[11px] font-semibold flex items-center gap-1 shadow-xs transition-colors cursor-pointer mr-1 whitespace-nowrap"
                          title="Verify and certify this stream"
                        >
                          <Check className="w-3 h-3 stroke-[2.5]" />
                          <span>Verify</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectPartner(item)}
                        aria-label={`View dossier for ${item.name}`}
                        title="View facility dossier"
                        className="hover:text-slate-900 p-2 rounded-md hover:bg-slate-100 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditPartner(item)}
                        aria-label={`Edit ${item.name}`}
                        title="Edit facility parameters"
                        className="hover:text-slate-900 p-2 rounded-md hover:bg-slate-100 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {partners.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center">
                  <div className="text-[13px] font-bold text-slate-800">
                    No matching facilities
                  </div>
                  <p className="mt-1 text-[12px] text-slate-500">
                    Clear the search or choose another verification status.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pt-2 text-[11.5px] text-slate-500">
        <span>
          Showing <strong>{partners.length}</strong> of {totalPartners} registered facilities in
          the regional network
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled
            className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-2.5 py-1 rounded-md bg-[#1b5e3a] text-white font-bold">1</span>
          <button
            type="button"
            disabled
            className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
