import { needColor } from "../nutritionColors";

const AMOUNT_SIGNIFICANT_DIGITS = 3;

type Props = {
  amount: number;
  unit: string;
  percentOfNeed: number;
  wholeDayPercent: number | null;
  hasSupplement: boolean;
};

/** Amount per 100 calories, its % of daily need, and the whole-diet % when a diet is set. */
export function MicronutrientRowValue({ amount, unit, percentOfNeed, wholeDayPercent, hasSupplement }: Props) {
  return (
    <>
      {amount.toLocaleString(undefined, { maximumSignificantDigits: AMOUNT_SIGNIFICANT_DIGITS })} {unit}
      <span className="ml-2 inline-block w-12 text-right text-neutral-400">{percentOfNeed.toFixed(0)}%</span>
      {wholeDayPercent !== null && <WholeDayPercent percent={wholeDayPercent} hasSupplement={hasSupplement} />}
    </>
  );
}

function WholeDayPercent({ percent, hasSupplement }: { percent: number; hasSupplement: boolean }) {
  return (
    <span
      className={`ml-1 inline-block w-20 text-right ${needColor(percent)}`}
      title={hasSupplement ? "Includes your supplement" : undefined}
    >
      ({percent.toFixed(0)}%{hasSupplement && "+"})
    </span>
  );
}
