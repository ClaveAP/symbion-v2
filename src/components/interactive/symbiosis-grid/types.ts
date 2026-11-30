export interface NodePosition {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export type StreamTab = "all" | "material" | "energy";

export function calculateDefaultNodes(width: number): Record<string, NodePosition> {
  const effectiveW = Math.max(width, 500);
  const isCompact = effectiveW < 560;
  const cardW = isCompact ? 155 : 175;
  const leftX = 14;
  const rightX = effectiveW - cardW - 14;

  return {
    municipal: { id: "municipal", x: leftX, y: 16, w: cardW, h: 78 },
    mandi: { id: "mandi", x: leftX, y: 136, w: cardW, h: 74 },
    biomass: { id: "biomass", x: leftX, y: 254, w: cardW, h: 74 },
    cbgPlant: { id: "cbgPlant", x: rightX, y: 16, w: cardW, h: 80 },
    cgd: { id: "cgd", x: rightX, y: 136, w: cardW, h: 76 },
    fom: { id: "fom", x: rightX, y: 254, w: cardW, h: 74 },
  };
}
