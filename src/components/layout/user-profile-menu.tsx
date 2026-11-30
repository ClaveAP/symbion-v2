"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useUserSession, UserRole } from "@/context/user-session-context";
import { ProfileMenuDropdown } from "@/components/layout/profile-menu-dropdown";
import { ChevronDown, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileMenuProps {
  compact?: boolean;
}

export function UserProfileMenu({ compact = false }: UserProfileMenuProps) {
  const router = useRouter();
  const {
    currentUser,
    activeRole,
    isLoggedOut,
    switchRole,
    logout,
    login,
    allUsers,
  } = useUserSession();

  const [isOpen, setIsOpen] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const handleSwitchAccount = useCallback(
    (role: UserRole) => {
      switchRole(role);
      setIsOpen(false);
    },
    [switchRole]
  );

  const handleLogout = useCallback(() => {
    logout();
    setIsOpen(false);
    router.push("/login");
  }, [logout, router]);

  const handleLogin = useCallback(
    (role: UserRole) => {
      login(role);
      setIsOpen(false);
    },
    [login]
  );

  return (
    <div ref={menuRef} className="relative inline-block text-left">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={
          currentUser
            ? `Account menu for ${currentUser.displayName} (${currentUser.roleLabel})`
            : "User account menu (Session Inactive)"
        }
        className={cn(
          "group flex h-9 items-center rounded-lg border border-slate-200 bg-white transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b5e3a] focus-visible:ring-offset-1 cursor-pointer",
          compact ? "px-2 gap-1.5" : "px-2.5 gap-2"
        )}
      >
        {currentUser ? (
          <>
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold select-none",
                currentUser.accent.bg,
                currentUser.accent.text
              )}
            >
              {currentUser.initials}
            </span>
            {!compact && (
              <span className="max-w-[140px] truncate text-[12.5px] font-medium text-slate-800 whitespace-nowrap">
                {currentUser.displayName}
              </span>
            )}
          </>
        ) : (
          <>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
              <User className="h-3.5 w-3.5" />
            </span>
            {!compact && (
              <span className="text-[12.5px] font-medium text-slate-600 whitespace-nowrap">
                Sign in
              </span>
            )}
          </>
        )}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <ProfileMenuDropdown
          isLoggedOut={isLoggedOut}
          currentUser={currentUser}
          activeRole={activeRole}
          allUsers={allUsers}
          showPermissions={showPermissions}
          onTogglePermissions={() => setShowPermissions((prev) => !prev)}
          onLogin={handleLogin}
          onSwitchAccount={handleSwitchAccount}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
