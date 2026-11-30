"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { IndustrialPartner, NetworkUpdate, UpdateCategory } from "./types";
import { INITIAL_PARTNERS, NETWORK_UPDATES } from "./initial-data";
import { exportPartnersCsv, filterPartnersList, getDisposalTagClass } from "./helpers";

export function useInputData() {
  const [partners, setPartners] = useState<IndustrialPartner[]>(INITIAL_PARTNERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [updateFilter, setUpdateFilter] = useState<"All" | UpdateCategory>("All");
  const [selectedUpdate, setSelectedUpdate] = useState<NetworkUpdate | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<IndustrialPartner | null>(null);
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);

  const [companyName, setCompanyName] = useState("");
  const [sector, setSector] = useState("");
  const [wasteType, setWasteType] = useState("");
  const [volume, setVolume] = useState("");
  const [unit, setUnit] = useState("t/mo");
  const [currentTreatment, setCurrentTreatment] = useState("Open Lagoon");
  const [coordinates, setCoordinates] = useState("23.3441, 85.3096 (Jhiri, Ranchi)");

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(null), 4000);
  };

  const resetForm = () => {
    setCompanyName("");
    setSector("");
    setWasteType("");
    setVolume("");
    setUnit("t/mo");
    setCurrentTreatment("Open Lagoon");
    setCoordinates("23.3441, 85.3096 (Jhiri, Ranchi)");
    setEditingPartnerId(null);
  };

  const autofillSubang = () => {
    setCompanyName("PT Sawit Subang Bio-Industri");
    setSector("Palm Oil Agro-Industry");
    setWasteType("Palm Oil Mill Effluent (POME)");
    setVolume("5000");
    setUnit("m³/mo");
    setCoordinates("Subang Smartpolitan Axis, West Java");
    setCurrentTreatment("Open Lagoon");
    showToast("Autofilled Subang facility parameters into intake form.");
  };

  const handleVerifyStream = (partnerId: string, partnerName: string) => {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === partnerId
          ? {
              ...p,
              verificationStatus: "Verified",
              badgeClass: "bg-slate-100 text-[#1b5e3a] border border-slate-200",
            }
          : p
      )
    );
    if (typeof window !== "undefined") {
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    }
    showToast(`Stream from "${partnerName}" verified by Estate Administrator!`);
  };

  const handleQuickType = (type: string) => {
    setWasteType(type);
    if (type.includes("Municipal")) {
      setVolume("2400");
      setUnit("t/mo");
      setSector("Municipal Solid Waste");
    } else if (type.includes("Mandi")) {
      setVolume("1575");
      setUnit("t/mo");
      setSector("Agricultural Wholesale Market");
    } else if (type.includes("Fly Ash")) {
      setVolume("140416");
      setUnit("t/mo");
      setSector("Thermal Power Generation");
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !wasteType || !volume) return;

    const existing = editingPartnerId
      ? partners.find((p) => p.id === editingPartnerId)
      : undefined;
    const parsedLocation = coordinates.includes("(")
      ? coordinates.split("(")[1]?.replace(")", "")
      : coordinates.trim();

    const newPartner: IndustrialPartner = {
      id: existing?.id ?? `p${Date.now()}`,
      name: companyName,
      location: parsedLocation || "Regional cluster",
      wasteType,
      specification: `Vol: ${volume} ${unit}`,
      volume: `${Number(volume).toLocaleString()} ${unit}`,
      currentDisposal: currentTreatment,
      disposalTagClass: getDisposalTagClass(currentTreatment),
      recommendedSolution:
        existing?.recommendedSolution ?? "Continuous Biogas Digester (GAIL Jhiri CBG)",
      verificationStatus: existing?.verificationStatus ?? "Verified",
      badgeClass:
        existing?.badgeClass ?? "bg-slate-100 text-[#1b5e3a] border border-slate-200",
    };

    setPartners(
      existing
        ? partners.map((p) => (p.id === existing.id ? newPartner : p))
        : [newPartner, ...partners]
    );
    showToast(
      existing
        ? `Facility "${companyName}" was updated successfully.`
        : `Facility "${companyName}" was registered and matched successfully.`
    );

    if (!existing && typeof window !== "undefined") {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#1b5e3a", "#64748b", "#0f172a"],
      });
    }
    resetForm();
  };

  const handleEditPartner = (partner: IndustrialPartner) => {
    const t = partner.currentDisposal.toLowerCase();
    setEditingPartnerId(partner.id);
    setCompanyName(partner.name);
    setSector("Agro-Industry & Sugar");
    setWasteType(partner.wasteType);
    setVolume(partner.volume.replace(/,/g, "").match(/[\d.]+/)?.[0] ?? "");
    setUnit(partner.volume.includes("m³") ? "m³/mo" : "t/mo");
    setCurrentTreatment(
      t.includes("lagoon")
        ? "Open Lagoon"
        : t.includes("landfill") || t.includes("dumpsite")
          ? "Landfill Disposal"
          : t.includes("third-party")
            ? "Third-Party Hauling"
            : "Unmanaged / No Solution"
    );
    setCoordinates(partner.location);
    document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDownloadRegistry = () => {
    exportPartnersCsv(partners);
    showToast("Partner registry CSV downloaded.");
  };

  const filteredPartners = filterPartnersList(partners, searchQuery, filterStatus);
  const filteredUpdates =
    updateFilter === "All"
      ? NETWORK_UPDATES
      : NETWORK_UPDATES.filter((item) => item.category === updateFilter);
  const verifiedPartnerCount = partners.filter(
    (p) => p.verificationStatus === "Verified"
  ).length;

  return {
    partners,
    filteredPartners,
    filteredUpdates,
    totalUpdatesCount: NETWORK_UPDATES.length,
    verifiedPartnerCount,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    toastMessage,
    updateFilter,
    setUpdateFilter,
    selectedUpdate,
    setSelectedUpdate,
    selectedPartner,
    setSelectedPartner,
    editingPartnerId,
    companyName,
    setCompanyName,
    sector,
    setSector,
    wasteType,
    setWasteType,
    volume,
    setVolume,
    unit,
    setUnit,
    currentTreatment,
    setCurrentTreatment,
    coordinates,
    setCoordinates,
    resetForm,
    autofillSubang,
    handleVerifyStream,
    handleQuickType,
    handleFormSubmit,
    handleEditPartner,
    handleDownloadRegistry,
  };
}
