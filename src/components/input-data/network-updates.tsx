"use client";

import React from "react";
import {
  Newspaper,
  BadgeCheck,
  Handshake,
  FileCheck2,
  ArrowUpRight,
} from "lucide-react";
import { NetworkUpdate, UpdateCategory } from "./types";

interface NetworkUpdatesProps {
  updates: NetworkUpdate[];
  totalCount: number;
  updateFilter: "All" | UpdateCategory;
  setUpdateFilter: (f: "All" | UpdateCategory) => void;
  onSelectUpdate: (update: NetworkUpdate) => void;
}

export function NetworkUpdates({
  updates,
  totalCount,
  updateFilter,
  setUpdateFilter,
  onSelectUpdate,
}: NetworkUpdatesProps) {
  return (
    <section className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#1b5e3a]" />
            <h2 className="text-[16px] font-bold text-slate-900 tracking-tight">
              Regional Intelligence & Network Updates
            </h2>
          </div>
          <p className="text-[12px] text-slate-500 mt-1 leading-relaxed">
            Demo bulletins show how verification, market, and policy changes can keep partners
            informed after implementation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" aria-label="Filter network updates">
          {(["All", "Verification", "Market", "Policy"] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setUpdateFilter(filter)}
              aria-pressed={updateFilter === filter}
              className={`px-3 py-1.5 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                updateFilter === filter
                  ? "bg-[#1b5e3a] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px] gap-6 pt-2">
        <div className="divide-y divide-slate-100">
          {updates.map((update) => {
            const UpdateIcon =
              update.category === "Verification"
                ? BadgeCheck
                : update.category === "Market"
                  ? Handshake
                  : FileCheck2;

            return (
              <article
                key={update.id}
                className="grid grid-cols-[36px_minmax(0,1fr)] gap-3 py-4 first:pt-3"
              >
                <span className="w-9 h-9 rounded-lg bg-slate-100 text-[#1b5e3a] flex items-center justify-center">
                  <UpdateIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[10.5px] uppercase font-bold text-[#1b5e3a]">
                      {update.category}
                    </span>
                    <span className="text-[10.5px] text-slate-400">{update.timestamp}</span>
                  </div>
                  <h3 className="text-[13.5px] font-bold text-slate-900 mt-1 leading-snug">
                    {update.title}
                  </h3>
                  <p className="text-[12px] text-slate-500 mt-1 leading-relaxed max-w-3xl">
                    {update.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectUpdate(update)}
                    className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#1b5e3a] hover:underline cursor-pointer"
                  >
                    {update.action}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="xl:border-l xl:border-slate-100 xl:pl-6 py-3">
          <span className="text-[11px] uppercase font-bold text-slate-400">
            Implementation preview
          </span>
          <h3 className="text-[14px] font-bold text-slate-900 mt-2">
            A single operational signal for every partner
          </h3>
          <p className="text-[12px] text-slate-500 mt-2 leading-relaxed">
            In production, this feed can combine survey milestones, new exchange opportunities,
            audit reminders, and policy notices from verified data sources.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-slate-500">Demo bulletins</span>
              <strong className="text-slate-900">{totalCount}</strong>
            </div>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-slate-500">Actionable items</span>
              <strong className="text-amber-700">2 pending</strong>
            </div>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-slate-500">Last refresh</span>
              <strong className="text-[#1b5e3a]">Today</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
