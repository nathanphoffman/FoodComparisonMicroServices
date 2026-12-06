import { useEffect } from "react";
import type { DietSettings } from "../../../nutrition/FoodTableRda";
import type { DietInput } from "../../../types/FoodTableTypes";
import { type BuilderFood, settingsOf, toInput } from "./DietMath";
import { useDietUpdates } from "./diet_state/useDietUpdates";
import { makeImportDiet } from "./diet_state/useDietImport";
import { useSavedDiet } from "./diet_state/useSavedDiet";
import { useSettledDiet } from "./diet_state/useSettledDiet";

type DietIdentity = { slug: string; name: string; storageKey: string };

type Options = {
  diet: DietIdentity;
  foods: BuilderFood[];
  onChange: (food: DietInput) => void;
  onSettingsChange?: (settings: DietSettings) => void;
};

/** Everything the diet builder remembers: the saved diet, telling the table when it changes, and importing a file. */
export function useDietState({ diet, foods, onChange, onSettingsChange }: Options) {
  const { slug, name, storageKey } = diet;
  const { saved, problem, setProblem, keep } = useSavedDiet(storageKey, foods);
  const { settleNow, settleLater, markActive, caloriesPerDay } = useSettledDiet(saved, foods);
  const { updateFoods, updateSettings } = useDietUpdates({ slug, name, foods, saved, keep, settleLater, onChange, onSettingsChange });

  // Tell the table about the saved food right away on load.
  useEffect(() => {
    onChange(toInput(slug, name, saved));
    onSettingsChange?.(settingsOf(saved, foods));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const importDiet = makeImportDiet({ slug, name, foods, keep, settleNow, setProblem, onChange, onSettingsChange });

  return {
    saved,
    problem,
    updateFoods,
    updateSettings,
    importDiet,
    markActive,
    caloriesPerDay: (ingredientSlug: string) => caloriesPerDay(saved, ingredientSlug),
  };
}
