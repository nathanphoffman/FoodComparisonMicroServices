import { TooltipRow } from "../../../../../Table/Tooltip";
import { MICRONUTRIENT_INFO, nutritionScale } from "../../../../nutrition/FoodTableCalculations";
import type { DietSettings, dailyNeeds } from "../../../../nutrition/FoodTableRda";
import type { MICRONUTRIENT_KEYS, NutritionDetail } from "../../../../types/FoodTableTypes";
import { MicronutrientRowLabel } from "./MicronutrientRowLabel";
import { MicronutrientRowValue } from "./MicronutrientRowValue";
import { PERCENT } from "@/lib/percent";

type Props = {
  nutrientKey: (typeof MICRONUTRIENT_KEYS)[number];
  detail: NutritionDetail;
  diet?: DietSettings | null;
  needs: ReturnType<typeof dailyNeeds>;
  dayScale: number | null;
};

/** One nutrient line: amount per 100 calories plus, with a diet, the whole-day % including absorption and supplements. */
export function MicronutrientRow({ nutrientKey, detail, diet, needs, dayScale }: Props) {
  const { label, unit, credit } = MICRONUTRIENT_INFO[nutrientKey];
  const amount = (detail.micronutrients?.[nutrientKey] ?? 0) * nutritionScale(detail.calories);
  const supplement = diet?.supplements?.[nutrientKey] ?? 0;
  const absorption = diet?.absorption?.[nutrientKey] ?? 1;
  const wholeDayAmount = dayScale == null ? null : amount * dayScale * absorption + supplement;

  return (
    <TooltipRow
      label={<MicronutrientRowLabel label={label} credit={credit} />}
      value={
        <MicronutrientRowValue
          amount={amount}
          unit={unit}
          percentOfNeed={(amount / needs[nutrientKey]) * PERCENT}
          wholeDayPercent={wholeDayAmount == null ? null : (wholeDayAmount / needs[nutrientKey]) * PERCENT}
          hasSupplement={supplement > 0}
        />
      }
    />
  );
}
