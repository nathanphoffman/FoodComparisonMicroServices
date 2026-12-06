import { useState } from "react";
import { DEBOUNCE_MS, useDebouncedCallback } from "../../../../../../hooks/useDebouncedCallback";
import { type BuilderFood, caloriesPerDayIn } from "../DietMath";
import type { Saved } from "../DietSaved";

/**
 * The calorie lines follow a delayed copy of the diet, so they update with the table instead of on every slider move.
 * The slider being dragged (the active one) is the exception: its own line follows the live diet.
 */
export function useSettledDiet(initial: Saved, foods: BuilderFood[]) {
  const [settled, setSettled] = useState<Saved>(initial);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const settleLater = useDebouncedCallback((next: Saved) => {
    setSettled(next);
    setActiveSlug(null);
  }, DEBOUNCE_MS);

  const caloriesPerDay = (live: Saved, ingredientSlug: string) =>
    caloriesPerDayIn(ingredientSlug === activeSlug ? live : settled, foods, ingredientSlug);

  return { settleNow: setSettled, settleLater, markActive: setActiveSlug, caloriesPerDay };
}
