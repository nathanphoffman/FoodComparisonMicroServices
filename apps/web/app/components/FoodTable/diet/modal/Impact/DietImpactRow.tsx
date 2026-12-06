import type { ScoredRow } from "../../../types/FoodTableTypes";
import type { Basis, Metric } from "./DietImpactMetrics";
import { judgeMetric } from "./DietImpactVerdict";
import { AmountCell, BenchmarkCell, MeanCell, OverallCell, PercentileCell } from "./impact_row/ImpactRowCells";
import { collectComparableValues, findBenchmarkAmount } from "./impact_row/ImpactRowData";

type Props = {
  metric: Metric;
  row: ScoredRow;

  /** The other foods' scored rows, which the diet is ranked against. */
  others: ScoredRow[];
  basis: Basis | null;
  benchmark: ScoredRow | null;
  benchmarkRawLandM2PerKg: number | null;
};

/** One measure of the diet: its amount, its percentile among foods, how far it is from the average food and from the average American diet, and the overall verdict. */
export function DietImpactRow({ metric, row, others, basis, benchmark, benchmarkRawLandM2PerKg }: Props) {
  const value = metric.value(row);

  if (value == null) return null;
  const benchmarkValue = benchmark ? (metric.value(benchmark) ?? null) : null;
  const verdict = judgeMetric(metric, value, collectComparableValues(metric, others), benchmarkValue);
  const amount = basis && metric.amount ? metric.amount(row, basis) : null;
  const benchmarkAmount = findBenchmarkAmount(metric, basis, benchmark, benchmarkRawLandM2PerKg);

  return (
    <div className="py-1.5 flex flex-col gap-0.5 md:flex-row md:items-baseline md:gap-4">
      <span className="w-28 shrink-0 font-medium text-neutral-800">{metric.label}</span>
      <AmountCell metric={metric} value={value} amount={amount} />
      <PercentileCell tier={verdict.percentileTier} percent={verdict.percent} />
      <MeanCell tier={verdict.meanTier} betterThanMean={verdict.betterThanMean} />
      <BenchmarkCell
        metric={metric}
        tier={verdict.benchmarkTier}
        betterThanBenchmark={verdict.betterThanBenchmark}
        amount={benchmarkAmount}
      />
      <OverallCell overall={verdict.overall} />
    </div>
  );
}
