"use client";

import React from "react";
import { UserRole } from "@/context/user-session-context";
import { ArrowRight, Eye, EyeOff, Lock, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoginFormProps {
  selectedRole: UserRole;
  username: string;
  password: string;
  showPassword: boolean;
  rememberMe: boolean;
  isLoading: boolean;
  onRoleChange: (role: UserRole) => void;
  onUsernameChange: (val: string) => void;
  onPasswordChange: (val: string) => void;
  onTogglePassword: () => void;
  onRememberMeChange: (val: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  onOpenModal: (type: "forgot" | "register") => void;
}

export function LoginForm({
  selectedRole,
  username,
  password,
  showPassword,
  rememberMe,
  isLoading,
  onRoleChange,
  onUsernameChange,
  onPasswordChange,
  onTogglePassword,
  onRememberMeChange,
  onSubmit,
  onOpenModal,
}: LoginFormProps) {
  return (
    <div className="md:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
      <div>
        <div className="mb-5">
          <h1 className="text-[24px] sm:text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
            Welcome Back
          </h1>
          <p className="text-[13px] text-slate-500 mt-1.5 leading-relaxed max-w-[48ch]">
            Sign in to monitor industrial circularity, optimize material flows, and evaluate decarbonization yields.
          </p>
        </div>

        {/* Role Switcher */}
        <div className="w-full grid grid-cols-2 p-1 bg-slate-100 rounded-xl my-5 border border-slate-200/80 gap-1">
          <button
            type="button"
            onClick={() => onRoleChange("regional_partner")}
            className={cn(
              "py-2 px-3 rounded-lg font-semibold transition-all text-center cursor-pointer text-[12px]",
              selectedRole === "regional_partner"
                ? "bg-white text-[#1b5e3a] shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            Regional Partner
          </button>
          <button
            type="button"
            onClick={() => onRoleChange("estate_administrator")}
            className={cn(
              "py-2 px-3 rounded-lg font-semibold transition-all text-center cursor-pointer text-[12px]",
              selectedRole === "estate_administrator"
                ? "bg-white text-[#1b5e3a] shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            Estate Administrator
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="username_id"
              className="block text-[11.5px] font-semibold text-slate-700 mb-1.5"
            >
              User ID or Email <span className="text-[#1b5e3a]">*</span>
            </label>
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="username_id"
                name="username_id"
                value={username}
                onChange={(e) => onUsernameChange(e.target.value)}
                placeholder="operator.subang@symbion.id"
                required
                className="w-full pl-10 pr-4 py-2.5 h-11 text-[13.5px] bg-slate-50/70 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]/20 focus:border-[#1b5e3a] transition-all text-slate-900 placeholder-slate-400"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="password"
                className="block text-[11.5px] font-semibold text-slate-700"
              >
                Password <span className="text-[#1b5e3a]">*</span>
              </label>
              <button
                type="button"
                onClick={() => onOpenModal("forgot")}
                className="text-xs text-[#1b5e3a] hover:text-[#14482c] hover:underline font-semibold cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full pl-10 pr-10 py-2.5 h-11 text-[13.5px] bg-slate-50/70 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]/20 focus:border-[#1b5e3a] transition-all text-slate-900"
              />
              <button
                type="button"
                onClick={onTogglePassword}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                title={showPassword ? "Hide password" : "Show password"}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => onRememberMeChange(e.target.checked)}
                className="w-4 h-4 text-[#1b5e3a] border-slate-300 rounded focus:ring-[#1b5e3a] focus:ring-offset-0 cursor-pointer accent-[#1b5e3a]"
              />
              <span className="text-xs text-slate-600 font-medium">
                Remember this session on this device
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-3 py-3 px-4 h-12 rounded-xl bg-[#1b5e3a] hover:bg-[#14482c] active:scale-[0.99] text-white font-semibold text-[14px] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Verifying Access...</span>
              </span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>Facility not yet registered in cluster?</span>
        <button
          type="button"
          onClick={() => onOpenModal("register")}
          className="font-semibold text-[#1b5e3a] hover:text-[#14482c] hover:underline cursor-pointer"
        >
          Request New Partner Access
        </button>
      </div>
    </div>
  );
}
