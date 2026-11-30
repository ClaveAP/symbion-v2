"use client";

import React, { useState } from "react";
import { useSymbion } from "@/context/symbion-context";
import { ResilienceStressPanel } from "./feasibility/resilience-stress-panel";
import { InvestmentRecommendationPanel } from "./feasibility/investment-recommendation-panel";

export function ProjectFeasibilityCard() {
  const { currency, scenario, currentCase, isJhiri } = useSymbion();
  const [shockPct, setShockPct] = useState<number>(20);

  const nominalIntake = isJhiri ? scenario.totalInputPerDay : 1_685_000;
  const remainingMultiplier = (100 - shockPct) / 100;
  const remainingIntake = Math.round(nominalIntake * remainingMultiplier);

  const baseRevenue = scenario.grossValue[currency];
  const remainingRevenue = baseRevenue * remainingMultiplier;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      <ResilienceStressPanel
        currency={currency}
        isJhiri={isJhiri}
        shockPct={shockPct}
        onShockChange={setShockPct}
        nominalIntake={nominalIntake}
        remainingIntake={remainingIntake}
        baseRevenue={baseRevenue}
        remainingRevenue={remainingRevenue}
      />
      <InvestmentRecommendationPanel
        caseTitle={currentCase.title}
        isJhiri={isJhiri}
      />
    </div>
  );
}
