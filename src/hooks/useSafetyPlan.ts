import { useState } from "react";
import { SafetyPlan } from "../types/SafetyPlan";

const STORAGE_KEY = "yarn-safety-plan";

export function useSafetyPlan() {

  const [plan, setPlan] =
    useState<SafetyPlan>(() => {
      const existing =
        localStorage.getItem(STORAGE_KEY);

      return existing
        ? JSON.parse(existing)
        : {};
    });

  const updatePlan = (
    values: Partial<SafetyPlan>
  ) => {

    const updated = {
      ...plan,
      ...values
    };

    setPlan(updated);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );
  };

  return {
    plan,
    updatePlan
  };
}