export interface FrameworkStep {
  stepNumber: number;
  badge: string;
  category: string;
  code: string;
  title: string;
  flowchartLabel: string;
  isAiPillar: boolean;
  codeBadge: string;
  badgeClass: string;
  description: string;
}

export const FRAMEWORK_STEPS: FrameworkStep[] = [
  {
    stepNumber: 1,
    badge: "Step 1 • Data",
    category: "DATA INTEGRATION",
    code: "DATA",
    title: "Data Collection & Multi-Tier Integration",
    flowchartLabel: "Data Collection & Multi-Tier Integration",
    isAiPillar: false,
    codeBadge: "bg-amber-100 text-amber-800 border-amber-300",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    description:
      "Ingests industrial profiles, material and energy flows, thermodynamic grades, spatial coordinates, logistic tariffs, and regulatory baselines. Real-world plant inputs are cross-verified and augmented by benchmark proxy databases.",
  },
  {
    stepNumber: 2,
    badge: "Step 2 • AI Pillar 1",
    category: "KNOWLEDGE GRAPH",
    code: "KG",
    title: "Knowledge Graph (KG) Ecosystem Modeling",
    flowchartLabel: "Industrial Ecosystem Modeling (KG)",
    isAiPillar: true,
    codeBadge: "bg-sky-100 text-sky-800 border-sky-300",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    description:
      "Represents industrial actors, material and energy streams, thermodynamic grades, and transport infrastructure as a dynamic multi-relational graph. Aggregates data through park operators to safeguard proprietary commercial secrets.",
  },
  {
    stepNumber: 3,
    badge: "Step 3 • Gap Analysis",
    category: "DIAGNOSTIC ENGINE",
    code: "GAP",
    title: "Supply-Demand & Compatibility Gap Analysis",
    flowchartLabel: "Supply-Demand & Compatibility Analysis",
    isAiPillar: false,
    codeBadge: "bg-purple-100 text-purple-800 border-purple-300",
    badgeClass: "bg-purple-50 text-purple-800 border-purple-200",
    description:
      "Identifies volumetric raw material deficits, unutilized slurry/effluent surpluses, stoichiometric requirements, and thermodynamic/chemical compatibility thresholds to determine whether secondary suppliers or off-takers are required.",
  },
  {
    stepNumber: 4,
    badge: "Step 4 • AI Pillar 2",
    category: "GRAPH NEURAL NET",
    code: "GNN",
    title: "Missing Industry Identification (GNN)",
    flowchartLabel: "Missing Industry Identification (GNN & User Needs)",
    isAiPillar: true,
    codeBadge: "bg-indigo-100 text-indigo-800 border-indigo-300",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    description:
      "Uses Graph Neural Networks to recommend complementary facility types (e.g. CSTR Anaerobic Digesters, Fly Ash Brick Plants, Biomass Pelletizers) that will absorb unutilized by-products and close open material loops.",
  },
  {
    stepNumber: 5,
    badge: "Step 5 • AI Pillar 3",
    category: "GENETIC ALGORITHM",
    code: "GA",
    title: "Configuration Optimization (Genetic Algorithm)",
    flowchartLabel: "Configuration Optimization (GA)",
    isAiPillar: true,
    codeBadge: "bg-slate-100 text-[#1b5e3a] border-slate-300",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    description:
      "Solves multi-objective Pareto optimization across resource utilization, gross economic revenue, transport distances, and avoided emissions subject to capacity and thermodynamic mass-balance constraints.",
  },
  {
    stepNumber: 6,
    badge: "Step 6 • AI Pillar 4",
    category: "AGENT-BASED MODEL",
    code: "ABM",
    title: "Dynamic Resilience Stress Testing (ABM)",
    flowchartLabel: "Dynamic Resilience Simulation (ABM)",
    isAiPillar: true,
    codeBadge: "bg-rose-100 text-rose-800 border-rose-300",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    description:
      "Deploys Agent-Based Modeling to simulate behavior under upstream supply disruption (-20% to -80%), facility operating-time downtime, and downstream off-take cancellations, confirming 70%–80% nominal performance retention.",
  },
  {
    stepNumber: 7,
    badge: "Step 7 • Synthesis",
    category: "ACTIONABLE ROADMAP",
    code: "ROAD",
    title: "Symbiosis Recommendations & Policy Report",
    flowchartLabel: "Symbiosis Recommendations & Policy Report",
    isAiPillar: false,
    codeBadge: "bg-teal-100 text-teal-800 border-teal-300",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    description:
      "Synthesizes recommended network configurations, capacity allocation, multi-currency Capex/Opex valuation, environmental carbon offsets, bottleneck mitigations, and strategic implementation pathways for park administrators.",
  },
];

export const PAPER_CITATION =
  "Nurcahyo, Z., Faiza, K. R., Anggoro, D. S., Prasetia, T. A., & Hidayat, A. P. (2026). Symbion: AI-Driven Decision Support for Resilient Industrial Symbiosis. Department of Industrial Systems Engineering, IPB University. Prepared for I-SINERGIE Malaysia 2026.";

export const RESEARCH_AUTHORS = [
  { name: "Zamzam Nurcahyo", email: "nczamzam@apps.ipb.ac.id", role: "Principal Investigator" },
  { name: "Kayla Rahma Faiza", email: "101006kayla@apps.ipb.ac.id", role: "Process Simulation" },
  { name: "Dhamar Syamhudi Anggoro", email: "dhamar11syamhudi@apps.ipb.ac.id", role: "Optimization & GA" },
  { name: "Trias Aldi Prasetia", email: "prasetiaalditrias@apps.ipb.ac.id", role: "Techno-Economic Analysis" },
  { name: "Agung Prayudha Hidayat", email: "agungprayudha@apps.ipb.ac.id", role: "Industrial Systems Engineering" },
];

export const LITERATURE_REFERENCES = [
  {
    citation: "Central Electricity Authority. (2022). Report on fly ash generation at coal/lignite based thermal power stations and its utilization in the country for the year 2021–22. Ministry of Power, Government of India.",
    domain: "Fly Ash Benchmark & National Power Surplus",
    tag: "Government Audit",
  },
  {
    citation: "Fraccascia, L., & Yazan, D. M. (2018). The role of online information-sharing platforms on the performance of industrial symbiosis networks. Resources, Conservation and Recycling, 136, 473–485.",
    domain: "Information Platforms & Enterprise Confidentiality",
    tag: "Scopus Q1",
  },
  {
    citation: "GAIL (India) Limited. (2021, March 18). GAIL and Ranchi Municipal Corporation sign agreement for setting up compressed biogas plant. GAIL (India) Limited.",
    domain: "Jhiri CBG 150 t/d Plant Operational Design",
    tag: "Industry Data",
  },
  {
    citation: "Krom, P., Piscicelli, L., & Frenken, K. (2022). Digital platforms for industrial symbiosis. Journal of Innovation Economics & Management, 39(3), 215–240.",
    domain: "Resource Matchmaking vs. Ecosystem Coordination",
    tag: "Academic Review",
  },
  {
    citation: "Kosmadakis, G. (2024). Industrial waste heat potential and heat exploitation solutions. Applied Thermal Engineering, 246, 122957.",
    domain: "221.32 TWh/yr Industrial Waste Heat Metric",
    tag: "Thermal Eng",
  },
  {
    citation: "Kechichian, E. R., Demir Duru, S., Quaranta, D., & Shin, N. Y. (2021). Circular economy in industrial parks: Technologies for competitiveness. World Bank Group.",
    domain: "World Bank Survey of 438 Global Eco-Industrial Parks",
    tag: "World Bank",
  },
  {
    citation: "Makropoulos, C., Kritikos, N.-A., & Pantazis, C. (2024). Matchmaking for industrial symbiosis: A digital tool for the identification, quantification and optimisation of symbiotic potential in industrial ecosystems. Frontiers in Chemical Engineering, 6, 1363888.",
    domain: "Digital Matching & Optimization Frontiers",
    tag: "Frontiers",
  },
  {
    citation: "Yadav, S. (2026, May 23). Ranchi Municipal Corporation boosts biogas plant capacity to 100 tonnes daily. The Times of India.",
    domain: "Empirical Wet Organic Waste Delivery Rate",
    tag: "Field Verification",
  },
];
