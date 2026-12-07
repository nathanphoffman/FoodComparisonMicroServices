import type { ScoredRow } from "../../../types/FoodTableTypes";
import { METRICS } from "./DietImpactMetrics";
import { judgeMetric } from "./DietImpactVerdict";
import { collectComparableValues } from "./impact_row/ImpactRowData";

export type MetricPercentile = { label: string; percent: number };

/** The share of foods the diet beats on each measure it has a score and enough foods to rank against. */
export function collectPercentiles(row: ScoredRow, others: ScoredRow[]): MetricPercentile[] {
  return METRICS.flatMap((metric) => {
    const value = metric.value(row);

    if (value == null) return [];
    const { percent } = judgeMetric(metric, value, collectComparableValues(metric, others), null);

    return percent === null ? [] : [{ label: metric.label, percent }];
  });
}
