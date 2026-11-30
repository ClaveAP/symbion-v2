"use client";

import React from "react";
import { UserProfile, UserRole } from "@/context/user-session-context";
import { User, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileLoggedOutViewProps {
  allUsers: UserProfile[];
  onLogin: (role: UserRole) => void;
}

export function ProfileLoggedOutView({
  allUsers,
  onLogin,
}: ProfileLoggedOutViewProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-600">
          <User className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-[13px] font-semibold text-slate-900">Session Inactive</h3>
          <p className="text-[11.5px] text-slate-500 leading-tight">
            Choose a profile to continue.
          </p>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <div className="px-1 text-[11px] font-medium text-slate-500">Select Role</div>

        {allUsers.map((user) => (
          <button
            key={user.id}
            type="button"
            onClick={() => onLogin(user.role)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 transition-all text-left group cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold border",
                  user.accent.bg,
                  user.accent.text,
                  user.accent.border
                )}
              >
                {user.initials}
              </div>
              <div>
                <span className="text-[12.5px] font-semibold text-slate-900 block">
                  {user.displayName}
                </span>
                <span className="text-[11px] text-slate-500 leading-none">
                  {user.roleLabel} • <span className="text-slate-400">{user.roleSubtitle}</span>
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-[#1b5e3a] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shrink-0">
              <span>Sign in</span>
              <UserCheck className="h-3.5 w-3.5" />
            </span>
          </button>
        ))}
      </div>

      <div className="pt-2 border-t border-slate-100 text-[10.5px] text-slate-400 text-center">
        I-SINERGIE Malaysia 2026
      </div>
    </div>
  );
}
