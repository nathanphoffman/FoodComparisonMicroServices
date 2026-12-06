import { Tooltip, TooltipRow, TooltipSection } from "../../../Table/Tooltip";
import type { WaterDetail } from "../../types/FoodTableTypes";
import { formatPerUnit, TooltipFootnote } from "./TooltipParts";
import { PERCENT } from "@/lib/percent";

export function WaterTooltip({
  detail,
  referenceTotal,
  divisor,
  unit,
  greenWaterWeight,
  greyWaterWeight,
  children,
}: {
  detail: WaterDetail;
  referenceTotal: number | null;
  divisor: number;
  unit: string;
  greenWaterWeight: number;
  greyWaterWeight: number;
  children: React.ReactNode;
}) {
  const weightedGreen = detail.green != null ? (greenWaterWeight / PERCENT) * detail.green : null;
  const weightedGrey = detail.grey != null ? (greyWaterWeight / PERCENT) * detail.grey : null;

  return (
    <Tooltip
      content={
        <TooltipSection title="Water breakdown">
          {detail.blue != null && (
            <TooltipRow label="Blue (irrigation)" value={`${formatPerUnit(detail.blue, divisor)} L/${unit}`} />
          )}

          {weightedGreen != null && (
            <TooltipRow label="Green (rain)" value={`${formatPerUnit(weightedGreen, divisor)} L/${unit}`} />
          )}

          {weightedGrey != null && (
            <TooltipRow label="Grey (pollution)" value={`${formatPerUnit(weightedGrey, divisor)} L/${unit}`} />
          )}

          {referenceTotal != null && (
            <TooltipFootnote>
              Reference total (independent source): {referenceTotal.toLocaleString()} L/kg
            </TooltipFootnote>
          )}

        </TooltipSection>
      }

    >
      {children}
    </Tooltip>
  );
}
