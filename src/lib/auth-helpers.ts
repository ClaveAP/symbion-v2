import type { UserProfile, UserRole } from "@/context/user-session-context";

export function parseUserCredentials(
  inputUsername: string,
  role: UserRole,
  demoProfiles: Record<UserRole, UserProfile>,
  customOrg?: string
): UserProfile {
  const trimmed = inputUsername.trim();

  if (
    trimmed === "operator.subang@symbion.id" ||
    trimmed === "partner.subang@symbion.eco"
  ) {
    return {
      ...demoProfiles.regional_partner,
      email: trimmed,
      role,
    };
  }

  if (
    trimmed === "admin.estate@symbion.id" ||
    trimmed === "admin.estate@symbion.eco"
  ) {
    return {
      ...demoProfiles.estate_administrator,
      email: trimmed,
      role,
    };
  }

  let email = "";
  let displayName = "";

  if (trimmed.includes("@")) {
    email = trimmed;
    const localPart = trimmed.split("@")[0];
    const words = localPart
      .replace(/[._\-+]/g, " ")
      .split(" ")
      .filter(Boolean);
    displayName = words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");
  } else {
    displayName = trimmed
      .split(" ")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    email = `${trimmed.toLowerCase().replace(/[^a-z0-9]/g, ".")}@symbion.eco`;
  }

  if (!displayName) {
    displayName =
      role === "regional_partner" ? "Regional Partner User" : "Estate Admin User";
  }

  const nameParts = displayName.split(" ").filter(Boolean);
  const initials =
    nameParts.length >= 2
      ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
      : displayName.slice(0, 2).toUpperCase();

  const isPartner = role === "regional_partner";
  const defaultOrg = isPartner
    ? customOrg ||
      (trimmed.includes("@") &&
      !trimmed.endsWith("@symbion.id") &&
      !trimmed.endsWith("@symbion.eco")
        ? `PT ${trimmed.split("@")[1].split(".")[0].toUpperCase()} Agro`
        : "PT Sawit Subang Bio-Industri")
    : customOrg || "Central Industrial Symbiosis Authority";

  return {
    id: `usr-custom-${Date.now()}`,
    displayName,
    email,
    role,
    roleLabel: isPartner ? "Regional Partner" : "Estate Administrator",
    roleSubtitle: isPartner ? "Industrial Partner" : "Cluster Authority",
    organization: defaultOrg,
    facilityScope: isPartner
      ? "Subang Smartpolitan Axis (POME & Biomass)"
      : "All Regional Clusters (Root Authority)",
    accessTier: isPartner
      ? "Tier-1 Industrial Partner"
      : "System Administrator (Level 3)",
    initials,
    accent: demoProfiles[role].accent,
    permissions: demoProfiles[role].permissions,
  };
}
