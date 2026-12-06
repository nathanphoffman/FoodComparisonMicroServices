import { sumOf } from "@/lib/sumOf";
import { aminoAcidProfile, MICRONUTRIENT_INFO } from "../../../nutrition/FoodTableCalculations";
import type { ScoredRow } from "../../../types/FoodTableTypes";
import { MICRONUTRIENT_KEYS, type RawFood } from "../../../types/FoodTableTypes";
import { formatNumber, formatShare, type MathContext, type MathStep } from "./MathShared";

/** The numbers behind the "points per 100 g" line. */
type PointsInputs = {
  weights: MathContext["sliders"]["nutritionWeights"];
  protein: number;
  fiber: number;
  satFat: number;
  freeSugar: number;
  sodiumMg: number;
  dailyValues: number;
  proteinQuality: number;
  aminoScore: number;
  points: number;
};

/** The step showing the weighted sum, first as a formula and then with this food's numbers. */
function pointsStep(inputs: PointsInputs): MathStep {
  const { weights, protein, fiber, satFat, freeSugar, sodiumMg, dailyValues, proteinQuality, aminoScore, points } =
    inputs;
  const withQuality = aminoScore < 1;

  return {
    label: "Points per 100 g (Nutrition sliders)",
    expression:
      `${weights.protein} × protein${withQuality ? " × protein quality" : ""} + ${weights.fiber} × fibre − ${weights.satFat} × sat. fat − ${weights.freeSugar} × free sugar − ${weights.sodium} × sodium mg ÷ 100 + ${weights.micronutrients} × vitamins, minerals & omega-3` +
      ` = ${weights.protein} × ${formatNumber(protein)}${withQuality ? ` × ${formatNumber(proteinQuality)}` : ""} + ${weights.fiber} × ${formatNumber(fiber)} − ${weights.satFat} × ${formatNumber(satFat)} − ${weights.freeSugar} × ${formatNumber(freeSugar)} − ${weights.sodium} × ${formatNumber(sodiumMg)} ÷ 100 + ${weights.micronutrients} × ${formatNumber(dailyValues)}`,
    result: formatNumber(points),
  };
}

const per100 = (perGram: number | null) => (perGram ?? 0) * 100;

/** Share of each vitamin/mineral's daily value in 100 g; missing ones add nothing. */
function dailyValueSharesOf(food: RawFood) {
  return MICRONUTRIENT_KEYS.filter((key) => food.micronutrients?.[key] != null).map(
    (key) => [key, per100(food.micronutrients![key]!) / MICRONUTRIENT_INFO[key].dailyValue] as const,
  );
}

type DailyValueShares = ReturnType<typeof dailyValueSharesOf>;

/** The weighted sum of the helps minus the harms. */
function weightedPoints(inputs: Omit<PointsInputs, "points">): number {
  const { weights, protein, fiber, satFat, freeSugar, sodiumMg, dailyValues, proteinQuality } = inputs;

  return (
    weights.protein * protein * proteinQuality +
    weights.fiber * fiber -
    weights.satFat * satFat -
    weights.freeSugar * freeSugar -
    (weights.sodium * sodiumMg) / 100 +
    weights.micronutrients * dailyValues
  );
}

/** Gathers every number the working shows, per 100 g so it reads like a label (same score as nutrition.rs's per-gram maths). */
function pointsInputs(food: RawFood, weights: PointsInputs["weights"], shares: DailyValueShares): PointsInputs {
  const fiber = per100(food.fiber);
  const freeSugar = Math.max(0, per100(food.sugar) - weights.sugarAllowance * fiber);

  // Protein earns points in proportion to how well its amino acids match the body's needs (nutrition.rs).
  const aminoScore = aminoAcidProfile({ protein: food.protein, aminoAcids: food.amino_acids })?.score ?? 1;
  const inputs = {
    weights,
    fiber,
    freeSugar,
    aminoScore,
    protein: per100(food.protein),
    satFat: per100(food.sat_fat),
    sodiumMg: per100(food.sodium),
    dailyValues: sumOf(shares.map(([key, share]) => MICRONUTRIENT_INFO[key].credit * share)),
    proteinQuality: 1 - Math.min(1, Math.max(0, weights.proteinQuality)) * (1 - aminoScore),
  };

  return { ...inputs, points: weightedPoints(inputs) };
}

function freeSugarStep(food: RawFood, { weights, fiber, freeSugar }: PointsInputs): MathStep {
  return {
    label: "Free sugar (g / 100 g)",
    expression: `max(0, sugar − ${weights.sugarAllowance} × fibre) = max(0, ${formatNumber(per100(food.sugar))} − ${weights.sugarAllowance} × ${formatNumber(fiber)})`,
    result: formatNumber(freeSugar),
  };
}

/** Lists each daily value counted; empty when the food has no vitamin or mineral data. */
function dailyValueSteps(shares: DailyValueShares, dailyValues: number): MathStep[] {
  if (shares.length === 0) return [];
  const terms = shares.map(([key, share]) => {
    const { label, credit } = MICRONUTRIENT_INFO[key];

    return `${label} ${formatShare(share * 100)}${credit === 2 ? " × 2" : ""}`;
  });

  return [
    {
      label: "Vitamins, minerals & omega-3 (daily values in 100 g)",
      expression: terms.join(" + "),
      result: formatNumber(dailyValues),
    },
  ];
}

/** Shown only when the amino acids cost the food some protein points. */
function proteinQualitySteps({ weights, aminoScore, proteinQuality }: PointsInputs): MathStep[] {
  if (aminoScore >= 1) return [];

  return [
    {
      label: "Protein quality (share of protein points kept)",
      expression: `1 − ${weights.proteinQuality} × (1 − amino acid score) = 1 − ${weights.proteinQuality} × (1 − ${formatNumber(aminoScore)})`,
      result: formatNumber(proteinQuality),
    },
  ];
}

function perCaloriesStep(food: RawFood, points: number, score: number): MathStep {
  return {
    label: "Per 100 kcal",
    expression: `points × 100 ÷ kcal per 100 g = ${formatNumber(points)} × 100 ÷ ${formatNumber(per100(food.calories))}`,
    result: formatNumber(score),
  };
}

/** Working for the Nutrition Score: the points per 100 g, then per 100 kcal. */
export function nutritionScoreMath(food: RawFood, row: ScoredRow, context: MathContext): MathStep[] {
  if (row.nutritionScore == null || food.calories <= 0) return [];
  const shares = dailyValueSharesOf(food);
  const inputs = pointsInputs(food, context.sliders.nutritionWeights, shares);

  return [
    freeSugarStep(food, inputs),
    ...dailyValueSteps(shares, inputs.dailyValues),
    ...proteinQualitySteps(inputs),
    pointsStep(inputs),
    perCaloriesStep(food, inputs.points, row.nutritionScore),
  ];
}
