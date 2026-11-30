import { IndustrialPartner } from "./types";

export function exportPartnersCsv(partners: IndustrialPartner[]): void {
  if (typeof window === "undefined") return;
  const escapeCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const header = [
    "Facility",
    "Location",
    "Waste Stream",
    "Specification",
    "Volume",
    "Current Disposal",
    "Matched Pathway",
    "Status",
  ];
  const rows = partners.map((p) => [
    p.name,
    p.location,
    p.wasteType,
    p.specification,
    p.volume,
    p.currentDisposal,
    p.recommendedSolution,
    p.verificationStatus,
  ]);
  const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "symbion-partner-registry.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

export function filterPartnersList(
  partners: IndustrialPartner[],
  searchQuery: string,
  filterStatus: string
): IndustrialPartner[] {
  const q = searchQuery.toLowerCase();
  return partners.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(q) ||
      p.wasteType.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q);
    if (filterStatus === "my_facility") {
      return (
        matchSearch &&
        (p.name.toLowerCase().includes("sawit") ||
          p.name.toLowerCase().includes("subang") ||
          p.location.toLowerCase().includes("subang"))
      );
    }
    return (
      matchSearch &&
      (filterStatus === "all" ||
        p.verificationStatus.toLowerCase() === filterStatus.toLowerCase())
    );
  });
}

export function getDisposalTagClass(treatment: string): string {
  const isRisky =
    treatment === "Open Lagoon" ||
    treatment === "Landfill Disposal" ||
    treatment === "Unmanaged / No Solution";
  return isRisky
    ? "bg-rose-50 text-rose-700 border border-rose-200"
    : "bg-slate-100 text-slate-700 border border-slate-200";
}
