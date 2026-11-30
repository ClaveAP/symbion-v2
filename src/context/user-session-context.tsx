"use client";

import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { parseUserCredentials } from "@/lib/auth-helpers";

export type UserRole = "regional_partner" | "estate_administrator";

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  role: UserRole;
  roleLabel: "Regional Partner" | "Estate Administrator";
  roleSubtitle: "Industrial Partner" | "Cluster Authority";
  organization: string;
  facilityScope: string;
  accessTier: string;
  initials: string;
  accent: {
    bg: string;
    text: string;
    border: string;
    ring: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
  };
  permissions: string[];
}

export const DEMO_PROFILES: Record<UserRole, UserProfile> = {
  regional_partner: {
    id: "usr-partner-subang",
    displayName: "Hendra Pratama",
    email: "partner.subang@symbion.eco",
    role: "regional_partner",
    roleLabel: "Regional Partner",
    roleSubtitle: "Industrial Partner",
    organization: "PT Sawit Subang Bio-Industri",
    facilityScope: "Subang Smartpolitan Axis (POME & Biomass)",
    accessTier: "Tier-1 Industrial Partner",
    initials: "HP",
    accent: {
      bg: "bg-slate-900",
      text: "text-white",
      border: "border-slate-800",
      ring: "focus-visible:ring-slate-700",
      badgeBg: "bg-slate-100",
      badgeText: "text-slate-700",
      badgeBorder: "border-slate-200",
    },
    permissions: [
      "Feedstock Intake & Waste Registration",
      "Live Stream Telemetry (POME, EFB)",
      "Local Node Mass Balance Audit",
      "Offtake Contract Verification",
    ],
  },
  estate_administrator: {
    id: "usr-admin-central",
    displayName: "Dr. Siti Aminah",
    email: "admin.estate@symbion.eco",
    role: "estate_administrator",
    roleLabel: "Estate Administrator",
    roleSubtitle: "Cluster Authority",
    organization: "Central Industrial Symbiosis Authority",
    facilityScope: "All Regional Clusters (Root Authority)",
    accessTier: "System Administrator (Level 3)",
    initials: "SA",
    accent: {
      bg: "bg-[#1b5e3a]",
      text: "text-white",
      border: "border-[#1b5e3a]",
      ring: "focus-visible:ring-[#1b5e3a]",
      badgeBg: "bg-slate-100",
      badgeText: "text-slate-800",
      badgeBorder: "border-slate-200",
    },
    permissions: [
      "Global Cluster Topology Configuration",
      "Cross-Facility Mass & Energy Balancing",
      "Ex-Ante Simulation Sensitivity & Stress Rules",
      "Dossier & Academic Publication Export",
      "Security & System Integrity Audits",
    ],
  },
};

interface UserSessionContextType {
  currentUser: UserProfile | null;
  activeRole: UserRole | null;
  isLoggedOut: boolean;
  isPartner: boolean;
  isAdmin: boolean;
  switchRole: (role: UserRole) => void;
  logout: () => void;
  login: (role?: UserRole, inputUsername?: string, inputOrg?: string) => void;
  allUsers: UserProfile[];
}

const UserSessionContext = createContext<UserSessionContextType | undefined>(undefined);

export function UserSessionProvider({ children }: { children: React.ReactNode }) {
  const [activeRole, setActiveRole] = useState<UserRole>("regional_partner");
  const [customProfile, setCustomProfile] = useState<UserProfile | null>(null);
  const [isLoggedOut, setIsLoggedOut] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const hasAuthCookie = document.cookie
          .split(";")
          .some((c) => c.trim().startsWith("symbion_auth=true"));
        const saved = localStorage.getItem("symbion_user_session");

        if (hasAuthCookie && saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.role) {
            setCustomProfile(parsed);
            setActiveRole(parsed.role);
            setIsLoggedOut(false);
            return;
          }
        }
        setIsLoggedOut(true);
      } catch (err) {
        console.error("Failed to restore user session", err);
        setIsLoggedOut(true);
      }
    }
  }, []);

  const currentUser = useMemo(() => {
    if (isLoggedOut) return null;
    if (customProfile) return customProfile;
    return DEMO_PROFILES[activeRole];
  }, [activeRole, isLoggedOut, customProfile]);

  const allUsers = useMemo(
    () => [DEMO_PROFILES.regional_partner, DEMO_PROFILES.estate_administrator],
    []
  );

  const isPartner =
    !isLoggedOut &&
    (currentUser?.role === "regional_partner" || activeRole === "regional_partner");
  const isAdmin =
    !isLoggedOut &&
    (currentUser?.role === "estate_administrator" || activeRole === "estate_administrator");

  const persistSession = (profile: UserProfile) => {
    if (typeof document !== "undefined") {
      document.cookie = "symbion_auth=true; path=/; max-age=2592000; SameSite=Lax";
    }
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("symbion_user_session", JSON.stringify(profile));
      } catch {
        // ignore storage errors
      }
    }
  };

  const switchRole = useCallback((role: UserRole) => {
    const demoProfile = DEMO_PROFILES[role];
    setActiveRole(role);
    setCustomProfile(demoProfile);
    setIsLoggedOut(false);
    persistSession(demoProfile);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedOut(true);
    setCustomProfile(null);
    if (typeof document !== "undefined") {
      document.cookie =
        "symbion_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
    }
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("symbion_user_session");
      } catch {
        // ignore
      }
    }
  }, []);

  const login = useCallback(
    (role?: UserRole, inputUsername?: string, inputOrg?: string) => {
      const targetRole = role || activeRole || "regional_partner";
      const profileToSet =
        inputUsername && inputUsername.trim()
          ? parseUserCredentials(inputUsername, targetRole, DEMO_PROFILES, inputOrg)
          : DEMO_PROFILES[targetRole];

      setActiveRole(targetRole);
      setCustomProfile(profileToSet);
      setIsLoggedOut(false);
      persistSession(profileToSet);
    },
    [activeRole]
  );

  return (
    <UserSessionContext.Provider
      value={{
        currentUser,
        activeRole: isLoggedOut ? null : activeRole,
        isLoggedOut,
        isPartner,
        isAdmin,
        switchRole,
        logout,
        login,
        allUsers,
      }}
    >
      {children}
    </UserSessionContext.Provider>
  );
}

export function useUserSession() {
  const context = useContext(UserSessionContext);
  if (!context) {
    throw new Error("useUserSession must be used within a UserSessionProvider");
  }
  return context;
}
