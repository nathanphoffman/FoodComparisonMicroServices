import { DEBOUNCE_MS, useDebouncedCallback } from "../../../../../../hooks/useDebouncedCallback";
import type { DietSettings } from "../../../../nutrition/FoodTableRda";
import type { DietInput } from "../../../../types/FoodTableTypes";
import { type BuilderFood, settingsOf, toInput } from "../DietMath";
import type { Saved } from "../DietSaved";

type Update_Dependencies = {
  slug: string;
  name: string;
  foods: BuilderFood[];
  saved: Saved;
  keep: (next: Saved) => void;
  settleLater: (next: Saved) => void;
  onChange: (food: DietInput) => void;
  onSettingsChange?: (settings: DietSettings) => void;
};

/** The two ways the diet changes while the user edits it; both save, then tell the table after a short delay. */
export function useDietUpdates(deps: Update_Dependencies) {
  const { slug, name, foods, saved, keep, settleLater, onChange, onSettingsChange } = deps;
  const debouncedOnChange = useDebouncedCallback(onChange, DEBOUNCE_MS);
  const debouncedSettings = useDebouncedCallback(
    (next: Saved) => onSettingsChange?.(settingsOf(next, foods)),
    DEBOUNCE_MS,
  );

  // Changes to the diet's foods or basis: saved, then the table rescores the food and the calorie lines catch up.
  function updateFoods(patch: Pick<Saved, "basis" | "ingredients">) {
    const next = { ...saved, ...patch };
    keep(next);
    debouncedOnChange(toInput(slug, name, next));
    settleLater(next);
  }

  // Changes to the person's settings or supplements: nothing to rescore, only the whole-diet tooltip numbers change.
  function updateSettings(patch: Partial<Saved>) {
    const next = { ...saved, ...patch };
    keep(next);
    debouncedSettings(next);

    if ("calorieTarget" in patch) settleLater(next);
  }

  return { updateFoods, updateSettings };
}
