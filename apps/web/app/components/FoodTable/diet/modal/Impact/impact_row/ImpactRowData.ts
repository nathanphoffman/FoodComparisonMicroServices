import type { ScoredRow } from "../../../../types/FoodTableTypes";
import type { Amount, Basis, Metric } from "../DietImpactMetrics";

/** The metric's value for every food that has one; foods without it can't be ranked against. */
export function collectComparableValues(metric: Metric, others: ScoredRow[]): number[] {
  return others.flatMap((food) => {
    const other = metric.value(food);

    return other == null ? [] : [other];
  });
}

/** What the benchmark amounts to on the same basis as your amount (a day at your calories, or per 1,000 kcal). */
export function findBenchmarkAmount(
  metric: Metric,
  basis: Basis | null,
  benchmark: ScoredRow | null,
  benchmarkRawLandM2PerKg: number | null,
): Amount | null {
  if (!benchmark || !basis || !metric.amount) return null;

  return metric.amount(benchmark, { ...basis, rawLandM2PerKg: benchmarkRawLandM2PerKg });
}
