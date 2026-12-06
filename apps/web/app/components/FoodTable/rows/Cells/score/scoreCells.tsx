import { netNutritionScore } from "../../../nutrition/FoodTableNetScore";
import { toNutritionDetail } from "../../../nutrition/FoodTableCalculations";
import { isDietSlug } from "../../../types/FoodTableTypes";
import type { CellInput } from "../../FoodTableCell";

import { AvailabilityCell } from "./AvailabilityCell";
import { FinalScoreCell } from "./FinalScoreCell";
import { NutritionScoreCell } from "./NutritionScoreCell";
import { RankCell } from "./RankCell";

export function rankCell({ food, context }: CellInput) {
  return <RankCell key="rank" rank={context.ranks.get(food.slug) ?? null} total={context.rankedCount} />;
}

export function nutritionScoreCell({ food, scoredRow, context }: CellInput) {
  const diet = isDietSlug(food.slug);

  return (
    <NutritionScoreCell
      key="nutritionScore"
      score={scoredRow?.nutritionScore ?? null}
      netScore={diet ? netNutritionScore(scoredRow?.nutritionScore ?? null, context.dietSettings, context.sliderValues.nutritionWeights) : null}
      detail={(diet ? context.dietNutrition : null) ?? toNutritionDetail(food)}
      diet={diet ? context.dietSettings : null}
      standard={context.nutrientStandard}
    />
  );
}

export function finalScoreCell({ scoredRow }: CellInput) {
  return <FinalScoreCell key="finalScore" ratio={scoredRow?.finalScore ?? null} />;
}

export function availabilityCell({ scoredRow }: CellInput) {
  return <AvailabilityCell key="availability" value={scoredRow?.availability ?? null} />;
}
