"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { useUserSession, UserRole } from "@/context/user-session-context";
import { LoginForm } from "@/components/login/login-form";
import { BrandShowcase } from "@/components/login/brand-showcase";
import { LoginModals } from "@/components/login/login-modals";
import { HelpCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useUserSession();

  const [selectedRole, setSelectedRole] = useState<UserRole>("regional_partner");
  const [username, setUsername] = useState("operator.subang@symbion.id");
  const [password, setPassword] = useState("IndustrialSymbiosis2026!");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [modalType, setModalType] = useState<"none" | "support" | "forgot" | "register">("none");
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [regCompany, setRegCompany] = useState("");
  const [regEmail, setRegEmail] = useState("");

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    if (role === "regional_partner") {
      setUsername("operator.subang@symbion.id");
      setPassword("IndustrialSymbiosis2026!");
    } else {
      setUsername("admin.estate@symbion.id");
      setPassword("MasterCluster2026!");
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    login(selectedRole, username);

    if (typeof window !== "undefined") {
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    }

    setTimeout(() => {
      setIsLoading(false);
      router.push("/");
    }, 450);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterSuccess(true);
    if (typeof window !== "undefined") {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.5 } });
    }
    setTimeout(() => {
      setRegisterSuccess(false);
      setModalType("none");
      setRegCompany("");
      setRegEmail("");
    }, 2000);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#f8fafc] text-slate-900 selection:bg-[#1b5e3a] selection:text-white overflow-x-hidden">
      {/* Crisp Minimal Architectural Engineering Grid Surface */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#f8fafc]">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #0f172a 1px, transparent 1px),
              linear-gradient(to bottom, #0f172a 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-60" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-60" />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-10 w-full px-4 sm:px-10 lg:px-12 py-4 sm:py-6 flex items-center justify-between border-b border-slate-200/60 bg-white/60 backdrop-blur-xs">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
            <Image
              src="/images/symbion-logo.png"
              alt="Symbion Official Logo"
              width={36}
              height={36}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[18px] sm:text-[20px] text-slate-900 tracking-tight leading-none">
              Symbion
            </span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
              v2.0
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 text-xs font-medium">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-[11.5px] whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#1b5e3a] shrink-0" />
            <span>System Operational</span>
          </div>

          <button
            type="button"
            onClick={() => setModalType("support")}
            className="hover:text-[#1b5e3a] text-slate-600 transition-colors font-semibold flex items-center gap-1.5 cursor-pointer text-xs whitespace-nowrap"
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>Help &amp; Support</span>
          </button>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="w-full max-w-[1040px] bg-white rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08),0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[560px]">
          <LoginForm
            selectedRole={selectedRole}
            username={username}
            password={password}
            showPassword={showPassword}
            rememberMe={rememberMe}
            isLoading={isLoading}
            onRoleChange={handleRoleChange}
            onUsernameChange={setUsername}
            onPasswordChange={setPassword}
            onTogglePassword={() => setShowPassword((prev) => !prev)}
            onRememberMeChange={setRememberMe}
            onSubmit={handleLoginSubmit}
            onOpenModal={(type) => setModalType(type)}
          />
          <BrandShowcase />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full px-6 sm:px-10 lg:px-12 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 border-t border-slate-200/60 bg-white/60 mt-auto">
        <p>© 2026 Symbion Industrial Symbiosis Decision Platform. All rights reserved.</p>
        <div className="flex items-center gap-5 mt-2 sm:mt-0 font-medium">
          <button type="button" onClick={() => setModalType("support")} className="hover:text-slate-800 cursor-pointer">
            Privacy Policy
          </button>
          <button type="button" onClick={() => setModalType("support")} className="hover:text-slate-800 cursor-pointer">
            Terms of Service
          </button>
          <button type="button" onClick={() => setModalType("support")} className="hover:text-slate-800 cursor-pointer">
            Help Center
          </button>
        </div>
      </footer>

      <LoginModals
        modalType={modalType}
        selectedRole={selectedRole}
        registerSuccess={registerSuccess}
        regCompany={regCompany}
        regEmail={regEmail}
        onClose={() => setModalType("none")}
        onApplyDemo={() => {
          setModalType("none");
          handleRoleChange(selectedRole);
        }}
        onRegCompanyChange={setRegCompany}
        onRegEmailChange={setRegEmail}
        onRegisterSubmit={handleRegisterSubmit}
      />
    </div>
  );
}
