"use client";

import React from "react";
import { UserProfile, UserRole } from "@/context/user-session-context";
import {
  Building2,
  Check,
  ChevronDown,
  Layers,
  Lock,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ProfileLoggedOutView } from "./profile-logged-out-view";

interface ProfileMenuDropdownProps {
  isLoggedOut: boolean;
  currentUser: UserProfile | null;
  activeRole: UserRole | null;
  allUsers: UserProfile[];
  showPermissions: boolean;
  onTogglePermissions: () => void;
  onLogin: (role: UserRole) => void;
  onSwitchAccount: (role: UserRole) => void;
  onLogout: () => void;
}

export function ProfileMenuDropdown({
  isLoggedOut,
  currentUser,
  activeRole,
  allUsers,
  showPermissions,
  onTogglePermissions,
  onLogin,
  onSwitchAccount,
  onLogout,
}: ProfileMenuDropdownProps) {
  return (
    <div
      role="menu"
      aria-orientation="vertical"
      tabIndex={-1}
      className="absolute right-0 top-full mt-2 w-[calc(100vw-32px)] sm:w-[360px] max-w-[360px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl ring-1 ring-slate-900/5 z-50 focus:outline-none"
    >
      {isLoggedOut || !currentUser ? (
        <ProfileLoggedOutView allUsers={allUsers} onLogin={onLogin} />
      ) : (
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold border",
                currentUser.accent.bg,
                currentUser.accent.text,
                currentUser.accent.border
              )}
            >
              {currentUser.initials}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-[13.5px] font-semibold text-slate-900 truncate">
                {currentUser.displayName}
              </h3>
              <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>

              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-md border whitespace-nowrap",
                    currentUser.accent.badgeBg,
                    currentUser.accent.badgeText,
                    currentUser.accent.badgeBorder
                  )}
                >
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                  <span>{currentUser.roleLabel}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="px-3 py-2 rounded-lg bg-white border border-slate-200/80 text-[11.5px] space-y-1">
            <div className="flex items-center gap-1.5 text-slate-700 font-medium truncate">
              <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{currentUser.organization}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
              <Layers className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{currentUser.facilityScope}</span>
            </div>
          </div>

          <div className="space-y-1.5 pt-0.5">
            <div className="px-1 text-[11px] font-medium text-slate-500">
              Switch Account
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {allUsers.map((user) => {
                const isCurrent = activeRole === user.role;
                return (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => onSwitchAccount(user.role)}
                    className={cn(
                      "flex items-center justify-between p-2 rounded-xl text-left transition-all border cursor-pointer",
                      isCurrent
                        ? "bg-slate-50 border-slate-300 text-slate-900 shadow-xs"
                        : "bg-white border-slate-200/70 hover:bg-slate-50 hover:border-slate-300 text-slate-600"
                    )}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10.5px] font-semibold border",
                          user.accent.bg,
                          user.accent.text,
                          user.accent.border
                        )}
                      >
                        {user.initials}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[12px] font-semibold text-slate-900 truncate block">
                          {user.displayName}
                        </span>
                        <span className="block text-[10.5px] text-slate-500 truncate leading-none mt-0.5">
                          {user.roleLabel}
                        </span>
                      </div>
                    </div>

                    {isCurrent ? (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1b5e3a] text-white shadow-xs">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                    ) : (
                      <span className="text-[10.5px] font-medium text-slate-500 hover:text-slate-700 px-1.5 py-0.5 rounded shrink-0">
                        Switch
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-0.5">
            <button
              type="button"
              onClick={onTogglePermissions}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-[11px] font-medium transition-colors border border-slate-200/70 cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-slate-400" />
                <span>View Role Permissions ({currentUser.permissions.length})</span>
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-400 transition-transform duration-200",
                  showPermissions && "rotate-180"
                )}
              />
            </button>

            {showPermissions && (
              <div className="mt-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] space-y-1.5">
                <div className="text-[10.5px] font-semibold text-slate-500">
                  Granted Capabilities
                </div>
                <ul className="space-y-1 text-slate-600">
                  {currentUser.permissions.map((perm, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <Check className="h-3 w-3 text-[#1b5e3a] shrink-0 stroke-[2.5]" />
                      <span className="truncate">{perm}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-1" />

          <button
            type="button"
            onClick={onLogout}
            className="group w-full flex items-center justify-between px-3 py-2 rounded-xl text-rose-700 hover:bg-rose-50 hover:text-rose-800 transition-colors text-[12px] font-semibold cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <LogOut className="h-4 w-4 text-rose-600 group-hover:text-rose-700 transition-colors" />
              <span>Log out</span>
            </span>
            <span className="text-[10.5px] text-rose-600/80 group-hover:text-rose-700 font-medium">
              End session
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
