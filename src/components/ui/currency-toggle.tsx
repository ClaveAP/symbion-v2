import React from "react";
import { Currency } from "@/types/symbion";
import { cn } from "@/lib/utils";

interface CurrencyToggleProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  className?: string;
  compact?: boolean;
}

export function CurrencyToggle({
  currentCurrency,
  onCurrencyChange,
  className,
  compact = false,
}: CurrencyToggleProps) {
  const currencies: { id: Currency; label: string; symbol: string; country: string }[] = [
    { id: "MYR", label: "MYR", symbol: "RM", country: "MY" },
    { id: "IDR", label: "IDR", symbol: "Rp", country: "ID" },
    { id: "USD", label: "USD", symbol: "$", country: "US" },
  ];

  return (
    <div
      className={cn(
        "inline-flex h-9 items-center p-1 rounded-lg bg-slate-100 border border-slate-200/80 shrink-0 select-none",
        className
      )}
      role="group"
      aria-label="Currency Switcher"
    >
      {currencies.map((curr) => {
        const isActive = currentCurrency === curr.id;
        return (
          <button
            key={curr.id}
            type="button"
            onClick={() => onCurrencyChange(curr.id)}
            className={cn(
              "h-7 px-2 sm:px-2.5 text-[12px] font-medium rounded-md transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer",
              isActive
                ? "bg-white text-slate-900 shadow-xs font-semibold border border-slate-200/70"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50",
              compact && "px-2 text-[11px]"
            )}
          >
            <span className="text-[11px] text-slate-500 font-medium">
              {curr.symbol}
            </span>
            <span className={cn(compact ? "hidden" : "hidden sm:inline")}>
              {curr.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
