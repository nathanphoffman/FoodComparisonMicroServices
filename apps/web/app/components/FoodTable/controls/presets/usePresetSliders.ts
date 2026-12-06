import { useState } from "react";
import { DEFAULT_SLIDER_VALUES } from "../../scoring/FoodTableDefaults";
import type { SliderValues } from "../../types/FoodTableTypes";
import type { Preset } from "./FoodTablePresetData";
import { DEFAULT_PRESET_KEY, PRESETS } from "./FoodTablePresetData";

// The preset used when the page first loads.
const defaultPreset = () => PRESETS.find((preset) => preset.key === DEFAULT_PRESET_KEY)!;

/** The slider values and which preset is highlighted. Reports every change to `onSliderValuesChange`. */
export function usePresetSliders(onSliderValuesChange: (values: SliderValues) => void) {
  const [sliderValues, setSliderValues] = useState<SliderValues>(DEFAULT_SLIDER_VALUES);

  // Presets reset the sliders by remounting them (sliderResetKey) with the
  // preset's values. Any manual change afterwards clears the highlight.
  const [activePreset, setActivePreset] = useState<string | null>(DEFAULT_PRESET_KEY);
  const [sliderResetKey, setSliderResetKey] = useState(0);
  const [scorePriorityLevels, setScorePriorityLevels] = useState(
    () => defaultPreset().scorePriorityLevels,
  );

  const [foodWeightLevels, setFoodWeightLevels] = useState(
    () => defaultPreset().foodWeightLevels,
  );

  function commit(next: SliderValues) {
    setSliderValues(next);
    onSliderValuesChange(next);
  }

  function commitByHand(next: SliderValues) {
    setActivePreset(null);
    commit(next);
  }

  function applyPreset(preset: Preset) {
    commit({ ...DEFAULT_SLIDER_VALUES, ...preset.changes });
    setScorePriorityLevels(preset.scorePriorityLevels);
    setFoodWeightLevels(preset.foodWeightLevels);
    setSliderResetKey((key) => key + 1);
    setActivePreset(preset.key);
  }

  // Sets one slider value by hand, which also clears the preset highlight.
  function setSlider<SliderKey extends keyof SliderValues>(key: SliderKey, value: SliderValues[SliderKey]) {
    commitByHand({ ...sliderValues, [key]: value });
  }

  const presetLevels = { foodWeights: foodWeightLevels, scorePriorities: scorePriorityLevels };

  return { sliderValues, activePreset, applyPreset, setSlider, presetLevels, sliderResetKey };
}
