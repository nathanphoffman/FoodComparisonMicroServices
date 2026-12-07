"use client";

import { BarController, BarElement, CategoryScale, Chart, LinearScale } from "chart.js";
import { useEffect, useRef } from "react";
import { PERCENT } from "@/lib/percent";
import type { MetricPercentile } from "./Impact/DietImpactPercentiles";

// Only the pieces a bar chart needs, so the rest of Chart.js stays out of the bundle.
Chart.register(BarController, BarElement, CategoryScale, LinearScale);

const BAR_COLOR = "#3b82f6";
const CHART_HEIGHT_PER_BAR_PX = 28;

/** One bar per measure: the share of foods in the table the diet beats (100 is better than all of them). */
export function DietImpactChart({ percentiles }: { percentiles: MetricPercentile[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const chart = new Chart(canvasRef.current!, {
      type: "bar",
      data: {
        labels: percentiles.map((entry) => entry.label),
        datasets: [{ data: percentiles.map((entry) => entry.percent), backgroundColor: BAR_COLOR }],
      },
      options: {
        indexAxis: "y",
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { min: 0, max: PERCENT, title: { display: true, text: "Percentile among foods" } } },
      },
    });

    // Destroy on change so the old chart doesn't keep drawing on the same canvas.
    return () => chart.destroy();
  }, [percentiles]);

  const description = percentiles.map((entry) => `${entry.label} ${Math.round(entry.percent)}`).join(", ");

  return (
    <div className="mt-2" style={{ height: percentiles.length * CHART_HEIGHT_PER_BAR_PX + CHART_HEIGHT_PER_BAR_PX * 2 }}>
      <canvas ref={canvasRef} role="img" aria-label={`Percentile among foods: ${description}`} />
    </div>
  );
}
