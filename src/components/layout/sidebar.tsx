"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSymbion } from "@/context/symbion-context";
import { SlidersHorizontal, X } from "lucide-react";
import { APP_NAVIGATION } from "@/components/layout/navigation-config";
import { CurrencyToggle } from "@/components/ui/currency-toggle";

interface SidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
}

export function Sidebar({ isOpen, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const {
    currentCaseId,
    setCurrentCaseId,
    setIsSandboxOpen,
    currency,
    setCurrency,
  } = useSymbion();

  const currentPath = pathname || "/";

  return (
    <aside
      id="application-navigation"
      aria-label="Primary application navigation"
      className={`fixed left-0 top-0 z-50 flex h-dvh w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        {/* Clean Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200/80 shrink-0">
          <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
              <Image
                src="/images/symbion-logo.png"
                alt="Symbion Logo"
                width={28}
                height={28}
                className="object-contain transition-transform group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[16px] font-bold text-slate-900 tracking-tight">
                Symbion
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                v2.0
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={onNavigate}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            aria-label="Close navigation sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Evaluation Cluster Switcher */}
        <div className="px-4 py-3.5 border-b border-slate-100">
          <div className="mb-2 px-1 text-[11px] font-medium text-slate-500">
            Evaluation Cluster
          </div>

          <div className="flex flex-col gap-1 bg-slate-100/80 p-1 rounded-lg border border-slate-200/70">
            <button
              type="button"
              onClick={() => setCurrentCaseId("jhiri-cbg")}
              className={`min-h-9 py-1.5 px-2.5 rounded-md text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                currentCaseId === "jhiri-cbg"
                  ? "bg-white text-slate-900 font-semibold shadow-xs border border-slate-200/70"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span className="text-[12px] truncate">1. Jhiri CBG (GAIL)</span>
              <span className="text-[11px] text-amber-700 font-semibold tabular-nums shrink-0">
                -70 t/d
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentCaseId("gadarwara-flyash")}
              className={`min-h-9 py-1.5 px-2.5 rounded-md text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                currentCaseId === "gadarwara-flyash"
                  ? "bg-white text-slate-900 font-semibold shadow-xs border border-slate-200/70"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span className="text-[12px] truncate">2. Gadarwara (NTPC)</span>
              <span className="text-[11px] text-sky-700 font-semibold tabular-nums shrink-0">
                +1.05M t
              </span>
            </button>
          </div>
        </div>

        {/* Currency Switcher inside Mobile Drawer */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between lg:hidden">
          <span className="text-[12px] font-medium text-slate-600">
            Currency
          </span>
          <CurrencyToggle
            currentCurrency={currency}
            onCurrencyChange={setCurrency}
          />
        </div>

        <div className="py-3 space-y-4">
          {APP_NAVIGATION.map((section) => (
            <div key={section.label} className="px-3">
              <div className="px-2.5 py-1 text-[11px] font-medium text-slate-400">
                {section.label}
              </div>
              <nav className="flex flex-col gap-1 mt-1" aria-label={section.label}>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/"
                      ? currentPath === "/"
                      : currentPath.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-10 items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                        isActive
                          ? "bg-[#1b5e3a] text-white font-medium shadow-xs"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-white" : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Sidebar Footer */}
      <div className="shrink-0 p-4 border-t border-slate-200/80 bg-white space-y-3">
        <button
          type="button"
          onClick={() => setIsSandboxOpen(true)}
          className="w-full min-h-10 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-[12.5px] font-medium border border-slate-200/80 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#1b5e3a]" />
          <span>Custom Sandbox</span>
        </button>

        <div className="px-1 text-[11px] text-slate-400 flex items-center justify-between">
          <span className="truncate">IPB University</span>
          <span className="text-slate-500 font-medium shrink-0">MY 2026</span>
        </div>
      </div>
    </aside>
  );
}
