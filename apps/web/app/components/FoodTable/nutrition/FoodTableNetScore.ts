import { MICRONUTRIENT_INFO } from "./Calc/MicronutrientInfo";
import type { DietSettings } from "./FoodTableRda";
import { SODIUM_KEY } from "./FoodTableSupplements";
import type { MicronutrientKey, NutritionWeights } from "../types/FoodTableTypes";

const POINTS_PER_CALORIES = 100;
const SODIUM_WEIGHT_PER_MG = 100;

/** Points per day from the vitamins and minerals taken as supplements, the same way a food's vitamins are counted. */
function vitaminPoints(supplements: NonNullable<DietSettings["supplements"]>, weight: number): number {
  let dailyValues = 0;

  for (const [key, amount] of Object.entries(supplements)) {
    if (key === SODIUM_KEY) continue;
    const { credit, dailyValue } = MICRONUTRIENT_INFO[key as MicronutrientKey];
    dailyValues += (credit * amount) / dailyValue;
  }

  return weight * dailyValues;
}

/**
 * The diet's Nutrition Score with its supplements and added salt counted as well, or null when there are none
 * (or no daily calories to spread them over). Mirrors compute_nutrition_score in nutrition.rs.
 */
export function netNutritionScore(
  score: number | null,
  diet: DietSettings | null,
  weights: NutritionWeights,
): number | null {
  const supplements = diet?.supplements;

  if (score == null || !diet?.calories || !supplements || Object.keys(supplements).length === 0) return null;
  const saltPenalty = (weights.sodium * (supplements[SODIUM_KEY] ?? 0)) / SODIUM_WEIGHT_PER_MG;
  const extraPoints = vitaminPoints(supplements, weights.micronutrients) - saltPenalty;

  return score + (extraPoints * POINTS_PER_CALORIES) / diet.calories;
}
