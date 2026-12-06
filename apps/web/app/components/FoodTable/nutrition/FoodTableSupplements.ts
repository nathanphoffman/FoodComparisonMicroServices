import { MICRONUTRIENT_KEYS, type MicronutrientKey } from "../types/FoodTableTypes";
import { MICRONUTRIENT_INFO } from "./FoodTableCalculations";

export const SODIUM_KEY = "sodium";

/** Everything that can be added to a diet as a pill or a shake of salt. Sodium is not a micronutrient: it counts against the score. */
export type SupplementKey = MicronutrientKey | typeof SODIUM_KEY;

export const SUPPLEMENT_KEYS: SupplementKey[] = [...MICRONUTRIENT_KEYS, SODIUM_KEY];

// One teaspoon of table salt is about 2,300 mg of sodium (also the US daily limit).
const SODIUM_PER_TEASPOON_SALT_MG = 2300;

/** What the supplement list needs to name a nutrient and pick a starting dose. */
export const SUPPLEMENT_INFO: Record<SupplementKey, { label: string; unit: "g" | "mg" | "µg"; dailyValue: number }> = {
  ...MICRONUTRIENT_INFO,
  [SODIUM_KEY]: { label: "Sodium (salt)", unit: "mg", dailyValue: SODIUM_PER_TEASPOON_SALT_MG },
};
