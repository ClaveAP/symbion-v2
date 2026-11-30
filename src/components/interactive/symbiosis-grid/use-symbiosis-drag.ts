"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { NodePosition, calculateDefaultNodes } from "./types";

export function useSymbiosisDrag(onResetNotice?: (msg: string) => void) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<Record<string, NodePosition>>(() =>
    calculateDefaultNodes(520)
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const dragStartPos = useRef({
    mouseX: 0,
    mouseY: 0,
    nodeX: 0,
    nodeY: 0,
  });

  const isPanningRef = useRef(false);
  const panStartRef = useRef({ x: 0, scrollLeft: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const w = Math.max(containerRef.current.clientWidth, 500);
        setNodes(calculateDefaultNodes(w));
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const scrollToSide = (side: "left" | "right") => {
    const el = scrollWrapperRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: side === "left" ? 0 : maxScroll, behavior: "smooth" });
  };

  const resetPositions = () => {
    const w = Math.max(containerRef.current?.clientWidth || 520, 500);
    setNodes(calculateDefaultNodes(w));
    onResetNotice?.("Network topology reset to balanced alignment.");
  };

  const handlePointerDown = (id: string, e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const node = nodes[id];
    if (!node) return;

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback for environments without pointer capture support
    }

    setDraggingId(id);
    dragStartPos.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      nodeX: node.x,
      nodeY: node.y,
    };
  };

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!draggingId) return;

      const deltaX = e.clientX - dragStartPos.current.mouseX;
      const deltaY = e.clientY - dragStartPos.current.mouseY;

      setNodes((prev) => {
        const node = prev[draggingId];
        if (!node) return prev;

        const container = containerRef.current;
        const containerW = container ? Math.max(container.clientWidth, 500) : 520;
        const containerH = container ? container.clientHeight : 370;

        const maxX = Math.max(10, containerW - node.w - 10);
        const maxY = Math.max(10, containerH - node.h - 10);

        return {
          ...prev,
          [draggingId]: {
            ...node,
            x: Math.max(10, Math.min(maxX, dragStartPos.current.nodeX + deltaX)),
            y: Math.max(10, Math.min(maxY, dragStartPos.current.nodeY + deltaY)),
          },
        };
      });
    },
    [draggingId]
  );

  const handlePointerUp = useCallback(() => {
    setDraggingId(null);
  }, []);

  useEffect(() => {
    if (!draggingId) return;
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [draggingId, handlePointerMove, handlePointerUp]);

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-draggable-node]")) return;
    isPanningRef.current = true;
    panStartRef.current = {
      x: e.clientX,
      scrollLeft: scrollWrapperRef.current?.scrollLeft || 0,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isPanningRef.current || !scrollWrapperRef.current) return;
      const deltaX = e.clientX - panStartRef.current.x;
      scrollWrapperRef.current.scrollLeft = panStartRef.current.scrollLeft - deltaX;
    };

    const handleMouseUp = () => {
      isPanningRef.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const createPath = (sourceId: string, targetId: string) => {
    const s = nodes[sourceId];
    const t = nodes[targetId];
    if (!s || !t) return { d: "", labelX: 0, labelY: 0 };

    const isTargetRight = t.x + t.w / 2 >= s.x + s.w / 2;
    const startX = isTargetRight ? s.x + s.w : s.x;
    const startY = s.y + s.h / 2;
    const endX = isTargetRight ? t.x : t.x + t.w;
    const endY = t.y + t.h / 2;

    const dx = Math.max(25, Math.abs(endX - startX) * 0.45);
    const cp1x = isTargetRight ? startX + dx : startX - dx;
    const cp2x = isTargetRight ? endX - dx : endX + dx;

    return {
      d: `M ${startX} ${startY} C ${cp1x} ${startY}, ${cp2x} ${endY}, ${endX} ${endY}`,
      labelX: (startX + endX) / 2,
      labelY: (startY + endY) / 2,
    };
  };

  return {
    containerRef,
    scrollWrapperRef,
    nodes,
    draggingId,
    scrollToSide,
    resetPositions,
    handlePointerDown,
    handleCanvasMouseDown,
    createPath,
  };
}
