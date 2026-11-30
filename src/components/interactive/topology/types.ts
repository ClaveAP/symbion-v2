export interface NodePosition {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export type StreamFilter = "all" | "feedstock" | "outputs";
export type CanvasSection = "inputs" | "hub" | "outputs";

export function calculateDefaultTopologyNodes(
  isJhiri: boolean,
  containerW: number = 1050
): Record<string, NodePosition> {
  const w = Math.max(containerW, 880);
  const pad = 24;

  if (isJhiri) {
    const leftX = pad;
    const rightX = w - 230 - pad;
    const hubX = Math.round((w - 250) / 2);

    return {
      muni: { id: "muni", x: leftX, y: 35, w: 220, h: 125 },
      agri: { id: "agri", x: leftX, y: 280, w: 220, h: 130 },
      hub: { id: "hub", x: hubX, y: 135, w: 250, h: 175 },
      cbg: { id: "cbg", x: rightX, y: 35, w: 230, h: 125 },
      fom: { id: "fom", x: rightX, y: 280, w: 230, h: 125 },
    };
  }

  const leftX = pad;
  const rightX = w - 260 - pad;

  return {
    ntpc: { id: "ntpc", x: leftX, y: 155, w: 260, h: 160 },
    cement: { id: "cement", x: rightX, y: 40, w: 260, h: 130 },
    surplus: { id: "surplus", x: rightX, y: 265, w: 260, h: 145 },
  };
}
