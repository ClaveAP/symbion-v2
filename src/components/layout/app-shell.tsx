"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SymbionProvider, useSymbion } from "@/context/symbion-context";
import { UserSessionProvider, useUserSession } from "@/context/user-session-context";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { UserProfileMenu } from "@/components/layout/user-profile-menu";
import { CustomSandboxModal } from "@/components/interactive/custom-sandbox-modal";
import { CurrencyToggle } from "@/components/ui/currency-toggle";
import { Menu, X, AlertCircle } from "lucide-react";

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isSandboxOpen, setIsSandboxOpen, currency, setCurrency } = useSymbion();
  const { isLoggedOut, login } = useUserSession();
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);

  // Client-side authentication guard: redirect to /login if logged out
  useEffect(() => {
    if (isLoggedOut && pathname !== "/login") {
      router.replace("/login");
    }
  }, [isLoggedOut, pathname, router]);

  // When on the standalone login page, bypass analytical sidebar & header
  if (pathname === "/login") {
    return <div className="min-h-screen w-full bg-slate-50">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-canvas text-slate-dark flex">
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-[70] -translate-y-20 rounded-lg bg-slate-950 px-4 py-2 text-[13px] font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      {/* Mobile Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 shadow-xs lg:hidden select-none">
        {/* Left: Brand Logo & Title (Protected against shrinking) */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0">
            <Image
              src="/images/symbion-logo.png"
              alt="Symbion Logo"
              width={26}
              height={26}
              className="object-contain transition-transform group-hover:scale-105"
              priority
            />
          </div>
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="text-[15px] font-bold text-slate-900 tracking-tight">
              Symbion
            </span>
            <span className="text-[10.5px] text-slate-400 font-medium">
              v2.0
            </span>
          </div>
        </Link>

        {/* Right: Currency Toggle + Account Menu + Navigation Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <CurrencyToggle
            currentCurrency={currency}
            onCurrencyChange={setCurrency}
            compact
          />

          <UserProfileMenu compact />

          <button
            type="button"
            onClick={() => setIsNavigationOpen((open) => !open)}
            aria-controls="application-navigation"
            aria-expanded={isNavigationOpen}
            aria-label={isNavigationOpen ? "Close navigation" : "Open navigation"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b5e3a] transition-colors cursor-pointer"
          >
            {isNavigationOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {isNavigationOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsNavigationOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
        />
      )}

      {/* Fixed Left Navigation Sidebar */}
      <Sidebar
        isOpen={isNavigationOpen}
        onNavigate={() => setIsNavigationOpen(false)}
      />

      {/* Fixed Desktop Top Utility Header */}
      <Header />

      {/* Main Analytical Content Workspace */}
      <div className="flex min-w-0 flex-1 flex-col pt-16 lg:pl-64 lg:pt-16">
        {/* Logged-out Demo Session Alert Banner */}
        {isLoggedOut && (
          <div className="mx-4 mt-4 sm:mx-6 lg:mx-10 p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-900 flex flex-wrap items-center justify-between gap-3 text-[12.5px] shadow-xs">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" />
              <span>
                <strong>Session Inactive:</strong> Choose a demo profile to continue.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3 py-1.5 rounded-lg bg-[#1b5e3a] hover:bg-[#14482c] text-white font-medium text-[12px] transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Sign In</span>
              </Link>
              <button
                type="button"
                onClick={() => login("regional_partner")}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-amber-300 hover:bg-amber-100/60 text-amber-900 font-medium text-[12px] transition-colors"
              >
                Partner
              </button>
              <button
                type="button"
                onClick={() => login("estate_administrator")}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-amber-300 hover:bg-amber-100/60 text-amber-900 font-medium text-[12px] transition-colors"
              >
                Admin
              </button>
            </div>
          </div>
        )}

        {/* Dynamic Page Content */}
        <main id="main-content" className="w-full min-w-0 max-w-[1440px] mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>

      {/* Global Custom Facility Sandbox Modal */}
      <CustomSandboxModal
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        currency={currency}
      />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SymbionProvider>
      <UserSessionProvider>
        <ShellInner>{children}</ShellInner>
      </UserSessionProvider>
    </SymbionProvider>
  );
}
