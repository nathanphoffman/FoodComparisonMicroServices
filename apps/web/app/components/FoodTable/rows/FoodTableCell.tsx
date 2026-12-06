import type { DietSettings, NutrientStandard } from "../nutrition/FoodTableRda";
import type { ScoredRow } from "../types/FoodTableTypes";
import type { ColConfig, NutritionDetail, RawFood, SliderValues } from "../types/FoodTableTypes";

import { emissionsCell, landUseCell, waterCell } from "./Cells/environment/environmentCells";
import { captiveSentienceCell, directKillCell, sentientHarmCell } from "./Cells/harm/harmCells";
import { NameCell } from "./Cells/NameCell";
import { availabilityCell, finalScoreCell, nutritionScoreCell, rankCell } from "./Cells/score/scoreCells";

/** What every cell in the table can need besides its own food. */
export type CellContext = {
  unit: string;
  sliderValues: SliderValues;
  nutrientStandard: NutrientStandard;
  dietSettings: DietSettings | null;

  /** The diet's combined nutrition, for its tooltip. */
  dietNutrition: NutritionDetail | null;
  ranks: Map<string, number>;
  rankedCount: number;
  onSelect: (slug: string) => void;
};

/** One food's row, as seen by the function that draws a single cell. */
export type CellInput = { food: RawFood; scoredRow: ScoredRow | undefined; context: CellContext };

function nameCell({ food, context }: CellInput) {
  return <NameCell key="name" name={food.name} slug={food.slug} onSelect={context.onSelect} />;
}

const CELL_RENDERERS: Record<ColConfig["key"], (input: CellInput) => React.ReactNode> = {
  name: nameCell,
  rank: rankCell,
  nutritionScore: nutritionScoreCell,
  emissions: emissionsCell,
  landUse: landUseCell,
  directKill: directKillCell,
  water: waterCell,
  captiveSentience: captiveSentienceCell,
  sentientHarm: sentientHarmCell,
  finalScore: finalScoreCell,
  availability: availabilityCell,
};

/** The cell for one column of one food's row. */
export function foodTableCell(
  columnKey: ColConfig["key"],
  food: RawFood,
  scoredRow: ScoredRow | undefined,
  context: CellContext,
) {
  return CELL_RENDERERS[columnKey]({ food, scoredRow, context });
}
