import { describeBetterBy, type Verdict } from "../DietImpactVerdict";
import { formatValue, ordinal, squareFeet } from "../DietImpactFormat";
import type { Amount, Metric } from "../DietImpactMetrics";

type Tier = NonNullable<Verdict["overall"]>;

const NO_TIER_COLOR = "text-neutral-500";

export function AmountCell({ metric, value, amount }: { metric: Metric; value: number; amount: Amount | null }) {
  return (
    <span className="w-52 shrink-0 text-neutral-700">
      {amount ? `${formatValue(amount.value, metric)} ${amount.unit}` : formatValue(value, metric)}
      {metric.label === "Land use" && amount && (
        <span className="block text-xs text-neutral-500">≈ {squareFeet(amount.value)} square</span>
      )}
    </span>
  );
}

export function PercentileCell({ tier, percent }: { tier: Tier | null; percent: number | null }) {
  return (
    <span className={`flex-1 ${tier?.color ?? NO_TIER_COLOR}`}>
      {tier && percent !== null ? (
        <>
          <strong>{tier.name}</strong> — {ordinal(Math.round(percent))} percentile
        </>
      ) : (
        "No comparison"
      )}
    </span>
  );
}

export function MeanCell({ tier, betterThanMean }: { tier: Tier | null; betterThanMean: number | null }) {
  return (
    <span className={`flex-1 ${tier?.color ?? NO_TIER_COLOR}`}>
      {tier && betterThanMean !== null ? (
        <>
          <strong>{tier.name}</strong> — {describeBetterBy(betterThanMean)}
        </>
      ) : (
        "No average"
      )}
    </span>
  );
}

type BenchmarkCellProps = { metric: Metric; tier: Tier | null; betterThanBenchmark: number | null; amount: Amount | null };

export function BenchmarkCell({ metric, tier, betterThanBenchmark, amount }: BenchmarkCellProps) {
  return (
    <span className={`flex-1 ${tier?.color ?? NO_TIER_COLOR}`}>
      {tier && betterThanBenchmark !== null ? (
        <>
          <strong>{tier.name}</strong> — {describeBetterBy(betterThanBenchmark)}
          {amount && ` (${formatValue(amount.value, metric)} ${amount.unit})`}
        </>
      ) : (
        "No benchmark"
      )}
    </span>
  );
}

export function OverallCell({ overall }: { overall: Tier | null }) {
  return (
    <span className={`w-28 shrink-0 font-semibold ${overall?.color ?? NO_TIER_COLOR}`}>{overall?.name ?? "—"}</span>
  );
}
