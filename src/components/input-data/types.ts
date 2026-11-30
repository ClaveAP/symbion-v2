export interface IndustrialPartner {
  id: string;
  name: string;
  location: string;
  wasteType: string;
  specification: string;
  volume: string;
  currentDisposal: string;
  disposalTagClass: string;
  recommendedSolution: string;
  verificationStatus: string;
  badgeClass: string;
}

export type UpdateCategory = "Verification" | "Market" | "Policy";

export interface NetworkUpdate {
  id: string;
  category: UpdateCategory;
  title: string;
  summary: string;
  timestamp: string;
  action: string;
}
