import type { DietInput } from "../../../../types/FoodTableTypes";
import type { DietSettings } from "../../../../nutrition/FoodTableRda";
import { type BuilderFood, settingsOf, toInput } from "../DietMath";
import { readDietFile, type Saved } from "../DietSaved";

type Import_Dependencies = {
  slug: string;
  name: string;
  foods: BuilderFood[];
  keep: (next: Saved) => void;
  settleNow: (next: Saved) => void;
  setProblem: (problem: string | null) => void;
  onChange: (food: DietInput) => void;
  onSettingsChange?: (settings: DietSettings) => void;
};

function describeDroppedFoods(droppedFoodCount: number) {
  if (droppedFoodCount === 0) return null;

  return `Imported, but ${droppedFoodCount} food(s) in the file are no longer available and were skipped.`;
}

/** Builds the file-import action; problems are shown to the user, not thrown. */
export function makeImportDiet(deps: Import_Dependencies) {
  const { slug, name, foods, keep, settleNow, setProblem, onChange, onSettingsChange } = deps;

  return async function importDiet(file: File | undefined) {
    if (!file) return;

    try {
      const { saved: next, droppedFoodCount } = await readDietFile(file, foods);
      keep(next);
      settleNow(next);
      onChange(toInput(slug, name, next));
      onSettingsChange?.(settingsOf(next, foods));
      setProblem(describeDroppedFoods(droppedFoodCount));
    } catch (error) {
      console.error("Could not import the diet:", error);
      setProblem(error instanceof Error ? error.message : String(error));
    }
  };
}
