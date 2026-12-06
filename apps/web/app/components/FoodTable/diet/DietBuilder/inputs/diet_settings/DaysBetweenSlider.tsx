import { Slider } from "../../../../../Inputs/Slider";
import { SliderRow } from "../../../../../Inputs/SliderRow";
import { MAX_DAYS_BETWEEN, MIN_DAYS_BETWEEN, mealsPerDayFor } from "../../../../nutrition/FoodTableAbsorption";
import type { SettingsProps } from "./SettingsProps";

const DAYS_BETWEEN_STEP = 0.1;
const DAYS_BETWEEN_HELP =
  "The longest you go without eating a food on this list. The longer the gap, the more of its B12, calcium and vitamin C arrives in one meal, beyond what your body can absorb at once, which lowers the whole-diet % daily need. 0.1 days is 10 meals a day.";

/** Slider for the longest gap between eating a food, which sets how much arrives in one meal. */
export function DaysBetweenSlider({ saved, onChange }: SettingsProps) {
  return (
    <SliderRow title={DAYS_BETWEEN_HELP} label={<DaysBetweenLabel daysBetween={saved.daysBetween} />}>
      <Slider
        min={MIN_DAYS_BETWEEN}
        max={MAX_DAYS_BETWEEN}
        step={DAYS_BETWEEN_STEP}
        value={saved.daysBetween}
        onChange={(daysBetween) => onChange({ daysBetween })}
      />
    </SliderRow>
  );
}

function DaysBetweenLabel({ daysBetween }: { daysBetween: number }) {
  return (
    <>
      Longest gap without eating a food on this list: {daysBetween.toFixed(1)} {daysBetween === 1 ? "day" : "days"}
      <span className="text-xs text-neutral-500"> (≈{mealsPerDayFor(daysBetween).toFixed(1)} meals / day)</span>
    </>
  );
}
