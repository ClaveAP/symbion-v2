"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useSymbion } from "@/context/symbion-context";
import { CurrencyToggle } from "@/components/ui/currency-toggle";
import { UserProfileMenu } from "@/components/layout/user-profile-menu";
import { DownloadCloud } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const { currentCase, currency, setCurrency } = useSymbion();

  // Pages with monetary figures that require currency conversion
  const pagesWithCurrency = ["/", "/impact", "/stress-test", "/scenarios"];
  const hasCurrency = pagesWithCurrency.includes(pathname);

  // Export action only relevant on pages where report printing makes sense
  const hasExport = pathname === "/" || pathname === "/impact" || pathname === "/stress-test";

  const handleExportDossier = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 z-40 hidden lg:flex items-center justify-between px-6 xl:px-8 gap-4 select-none">
      {/* Left: Single-line Case Context */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <h2 className="text-[14px] font-semibold text-slate-900 tracking-tight truncate">
          {currentCase.facility}
        </h2>
        <span className="hidden xl:inline text-[12px] text-slate-400 shrink-0" aria-hidden="true">
          •
        </span>
        <span className="hidden xl:inline text-[12.5px] text-slate-500 whitespace-nowrap truncate">
          {currentCase.primaryStream} ({currentCase.designCapacity.toLocaleString()} {currentCase.capacityUnit})
        </span>
      </div>

      {/* Right: Utility Controls & Account Menu */}
      <div className="flex items-center gap-3 shrink-0">
        {hasCurrency && (
          <CurrencyToggle
            currentCurrency={currency}
            onCurrencyChange={setCurrency}
          />
        )}

        {hasExport && (
          <button
            type="button"
            onClick={handleExportDossier}
            className="inline-flex h-9 items-center gap-1.5 px-3.5 rounded-lg bg-[#1b5e3a] hover:bg-[#14482c] text-white text-[12.5px] font-medium whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            title="Print or save PDF report"
          >
            <DownloadCloud className="w-4 h-4 shrink-0" />
            <span>Export PDF</span>
          </button>
        )}

        <div className="h-5 w-px bg-slate-200" aria-hidden="true" />

        <UserProfileMenu />
      </div>
    </header>
  );
}
