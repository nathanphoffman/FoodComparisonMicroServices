import type { LandUseDetail, RawFood } from "../../../types/FoodTableTypes";
import type { CellInput } from "../../FoodTableCell";

import { EmissionsCell } from "./EmissionsCell";
import { LandUseCell } from "./LandUseCell";
import { WaterCell } from "./WaterCell";

export function emissionsCell({ scoredRow }: CellInput) {
  return (
    <EmissionsCell
      key="emissions"
      value={scoredRow?.emissions ?? null}
      breakdown={scoredRow?.emissionsBreakdown}
      divisor={scoredRow?.divisor ?? 1}
    />
  );
}

/** Stands in for the land breakdown of a food that has not been scored yet. */
function emptyLandUseDetail(type: RawFood["type"]): LandUseDetail {
  return {
    type,
    yieldKilogramsPerHectare: null,
    pastureHectaresPerKilogram: null,
    feedLandM2PerKg: null,
    rawM2PerKg: 0,
    landTypes: null,
    multiplier: 1,
  };
}

export function landUseCell({ food, scoredRow, context }: CellInput) {
  return (
    <LandUseCell
      key="landUse"
      value={scoredRow?.landUse ?? null}
      detail={scoredRow?.landUseDetail ?? emptyLandUseDetail(food.type)}
      divisor={scoredRow?.divisor ?? 1}
      unit={context.unit}
    />
  );
}

export function waterCell({ food, scoredRow, context }: CellInput) {
  return (
    <WaterCell
      key="water"
      value={scoredRow?.water ?? null}
      detail={scoredRow?.waterDetail}
      referenceTotal={food.type === "animal" ? food.feed_water_per_kg : food.water_per_kg}
      divisor={scoredRow?.divisor ?? 1}
      unit={context.unit}
      greenWaterWeight={context.sliderValues.greenWaterWeight}
      greyWaterWeight={context.sliderValues.greyWaterWeight}
    />
  );
}
