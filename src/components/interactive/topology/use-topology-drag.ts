"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { CanvasSection, NodePosition, calculateDefaultTopologyNodes } from "./types";

export function useTopologyDrag(isJhiri: boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<CanvasSection>("inputs");
  const [nodes, setNodes] = useState<Record<string, NodePosition>>(() =>
    calculateDefaultTopologyNodes(isJhiri, 1050)
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragStartPos = useRef({ mouseX: 0, mouseY: 0, nodeX: 0, nodeY: 0 });
  const isPanningRef = useRef(false);
  const panStartRef = useRef({ x: 0, scrollLeft: 0 });

  useEffect(() => {
    const updateSize = () => {
      const width = Math.max(containerRef.current?.clientWidth || 1050, 880);
      setNodes(calculateDefaultTopologyNodes(isJhiri, width));
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [isJhiri]);

  const resetPositions = () => {
    const width = Math.max(containerRef.current?.clientWidth || 1050, 880);
    setNodes(calculateDefaultTopologyNodes(isJhiri, width));
  };

  useEffect(() => {
    const el = scrollWrapperRef.current;
    if (!el) return;
    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = el.scrollLeft / maxScroll;
      if (ratio < 0.25) setActiveSection("inputs");
      else if (ratio > 0.75) setActiveSection("outputs");
      else setActiveSection("hub");
    };
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (section: CanvasSection) => {
    const el = scrollWrapperRef.current;
    if (!el) return;
    setActiveSection(section);
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    if (section === "inputs") el.scrollTo({ left: 0, behavior: "smooth" });
    else if (section === "hub") el.scrollTo({ left: maxScroll / 2, behavior: "smooth" });
    else el.scrollTo({ left: maxScroll, behavior: "smooth" });
  };

  const handlePointerDown = (id: string, e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const node = nodes[id];
    if (!node) return;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }
    setDraggingId(id);
    dragStartPos.current = { mouseX: e.clientX, mouseY: e.clientY, nodeX: node.x, nodeY: node.y };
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
        const containerW = container ? Math.max(container.clientWidth, 880) : 1050;
        const containerH = container ? container.clientHeight : 460;
        const maxX = Math.max(20, containerW - node.w - 12);
        const maxY = Math.max(20, containerH - node.h - 12);
        const newX = Math.max(12, Math.min(maxX, dragStartPos.current.nodeX + deltaX));
        const newY = Math.max(12, Math.min(maxY, dragStartPos.current.nodeY + deltaY));
        return { ...prev, [draggingId]: { ...node, x: newX, y: newY } };
      });
    },
    [draggingId]
  );

  const handlePointerUp = useCallback(() => setDraggingId(null), []);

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
    panStartRef.current = { x: e.clientX, scrollLeft: scrollWrapperRef.current?.scrollLeft || 0 };
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isPanningRef.current || !scrollWrapperRef.current) return;
      scrollWrapperRef.current.scrollLeft = panStartRef.current.scrollLeft - (e.clientX - panStartRef.current.x);
    };
    const onUp = () => {
      isPanningRef.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return {
    containerRef,
    scrollWrapperRef,
    activeSection,
    nodes,
    draggingId,
    resetPositions,
    scrollToSection,
    handlePointerDown,
    handleCanvasMouseDown,
  };
}
