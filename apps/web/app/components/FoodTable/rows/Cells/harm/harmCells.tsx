import { toIntelligenceDetail } from "../../../nutrition/FoodTableCalculations";
import { EMPTY_SENTIENT_HARM_DETAIL } from "../../../types/FoodTableTypes";
import type { CellInput } from "../../FoodTableCell";

import { CaptiveSentienceCell } from "./CaptiveSentienceCell";
import { DirectKillCell } from "./DirectKillCell";
import { SentientHarmCell } from "./SentientHarmCell";

export function directKillCell({ food, scoredRow }: CellInput) {
  return (
    <DirectKillCell
      key="directKill"
      value={scoredRow?.directKill ?? null}
      detail={toIntelligenceDetail(food)}
      killDetail={scoredRow?.killDetail}
      wildFishDeathsPerKg={scoredRow?.wildFishDeathsPerKg}
      explanation={food.sentient_harm_explanation}
    />
  );
}

export function captiveSentienceCell({ food, scoredRow, context }: CellInput) {
  return (
    <CaptiveSentienceCell
      key="captiveSentience"
      value={scoredRow?.captiveSentience ?? null}
      killDetail={scoredRow?.killDetail}
      captivityMultiplier={context.sliderValues.captivityMultiplier}
      explanation={food.sentient_harm_explanation}
    />
  );
}

export function sentientHarmCell({ food, scoredRow, context }: CellInput) {
  return (
    <SentientHarmCell
      key="sentientHarm"
      value={scoredRow?.sentientHarm ?? null}
      detail={scoredRow?.sentientHarmDetail ?? EMPTY_SENTIENT_HARM_DETAIL}
      divisor={scoredRow?.divisor ?? 1}
      killMultiplier={context.sliderValues.killMultiplier}
      explanation={food.sentient_harm_explanation}
    />
  );
}
