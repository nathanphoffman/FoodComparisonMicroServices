import { Slider } from "../../../../../Inputs/Slider";
import { SliderRow } from "../../../../../Inputs/SliderRow";
import { ACTIVITY_LEVELS } from "../../../../nutrition/FoodTableTargets";
import type { SettingsProps } from "./SettingsProps";

const ACTIVITY_HELP =
  "Sets a protein floor per kg of body weight (needs your weight): modest exercise 1.0, moderately-heavy exercise 1.1, heavy exercise 1.2, athlete 1.6, extreme athlete 2.0 g/kg, from sports-nutrition position statements. General uses the standard's own value, which is for ordinary everyday life.";

/** Slider that picks how active the person is, which sets their protein floor. */
export function ActivitySlider({ saved, onChange }: SettingsProps) {
  return (
    <SliderRow title={ACTIVITY_HELP} label={`Activity level: ${ACTIVITY_LEVELS[saved.activity].label}`}>
      <Slider
        min={0}
        max={ACTIVITY_LEVELS.length - 1}
        step={1}
        value={saved.activity}
        onChange={(activity) => onChange({ activity })}
      />
    </SliderRow>
  );
}
