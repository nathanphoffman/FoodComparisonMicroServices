import { TooltipSection } from "../../../../Table/Tooltip";
import { dailyNeeds, type DietSettings, type NutrientStandard, needsLabel } from "../../../nutrition/FoodTableRda";
import { MICRONUTRIENT_KEYS, type NutritionDetail } from "../../../types/FoodTableTypes";
import { MicronutrientRow } from "./micronutrient_rows/MicronutrientRow";
import { dayScaleOf } from "./nutritionColors";

type Props = { detail: NutritionDetail; diet?: DietSettings | null; standard: NutrientStandard };

/** Vitamins, minerals and omega-3 as a % of daily need per 100 calories, and for the whole diet with absorption and supplements. */
export function MicronutrientSection({ detail, diet, standard }: Props) {
  const dayScale = dayScaleOf(diet);
  const { sex = null, age = null, weightLb = null } = diet ?? {};
  const needs = dailyNeeds(standard, sex, age, weightLb);
  const needsName = needsLabel(standard, sex, age, weightLb);
  const keys = MICRONUTRIENT_KEYS.filter(
    (key) => detail.micronutrients?.[key] != null || (diet?.supplements?.[key] ?? 0) > 0,
  );

  if (keys.length === 0) return null;

  return (
    <TooltipSection title="Vitamins, minerals & omega-3 (% daily need)">
      <div className="text-neutral-400 -mt-1 mb-1">
        {dayScale != null ? `per 100 cal, (whole diet) · ${needsName}` : needsName}
      </div>
      {keys.map((key) => (
        <MicronutrientRow key={key} nutrientKey={key} detail={detail} diet={diet} needs={needs} dayScale={dayScale} />
      ))}
    </TooltipSection>
  );
}
