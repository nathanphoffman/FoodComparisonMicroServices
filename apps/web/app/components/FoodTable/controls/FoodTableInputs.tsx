"use client";

import { memo, useState } from "react";
import { DietSection } from "../diet/DietSection";
import type { DietSettings } from "../nutrition/FoodTableRda";
import type { ColConfig, DietInput, SliderValues } from "../types/FoodTableTypes";
import { FoodTableSliders } from "./FoodTableSliders";
import { FoodTablePresets } from "./presets/FoodTablePresets";
import { ScoringErrorBanner } from "./ScoringErrorBanner";
import { type DataSettings, FoodTableToolbar } from "./toolbar/FoodTableToolbar";
import { useColumnVisibility } from "./toolbar/useColumnVisibility";
import { usePresetSliders } from "./presets/usePresetSliders";

type Props = {
  foods: { slug: string; name: string; calories?: number }[];
  onSliderValuesChange: (values: SliderValues) => void;
  onActiveColsChange: (cols: ColConfig[]) => void;
  dataSettings: DataSettings;

  /** Everything the diet builder reports back: its food, its daily settings, and a request to show the breakdown. */
  diet: {
    onDietChange: (food: DietInput) => void;
    onSettingsChange: (settings: DietSettings) => void;
    onShow: () => void;
  };

  scoringError: { message: string; onDismiss: () => void } | null;
};

// Memoized so opening/closing the food detail modal doesn't re-render all the sliders
export const FoodTableInputs = memo(function FoodTableInputs({
  foods,
  onSliderValuesChange,
  onActiveColsChange,
  dataSettings,
  diet,
  scoringError,
}: Props) {
  const { sliderValues, activePreset, applyPreset, setSlider, presetLevels, sliderResetKey } =
    usePresetSliders(onSliderValuesChange);
  const { visibleColumns, toggleColumn } = useColumnVisibility(onActiveColsChange);
  const [showControls, setShowControls] = useState(false);

  return (
    <>
      <FoodTablePresets selected={activePreset} onSelect={applyPreset} />
      <button
        // Functional update flips the latest value, so rapid clicks never use a stale one.
        onClick={() => setShowControls((shown) => !shown)}
        className="md:hidden mb-3 w-full text-sm text-neutral-600 border border-neutral-200 rounded px-3 py-2 flex items-center justify-between bg-white"
      >
        Adjust scoring <span className="text-xs">{showControls ? "▴" : "▾"}</span>
      </button>
      <div className={showControls ? "block" : "hidden md:block"}>
        <FoodTableSliders
          onChange={setSlider}
          values={sliderValues}
          presetLevels={presetLevels}
          resetKey={sliderResetKey}
        />
        <DietSection
          foods={foods}
          options={{
            standard: dataSettings.nutrientStandard,
            onShow: diet.onShow,
            onSettingsChange: diet.onSettingsChange,
          }}

          onDietChange={diet.onDietChange}
        />
      </div>
      {scoringError && <ScoringErrorBanner message={scoringError.message} onDismiss={scoringError.onDismiss} />}
      <FoodTableToolbar
        dataSettings={dataSettings}
        reference={{ slug: sliderValues.referenceSlug, onChange: (slug) => setSlider("referenceSlug", slug) }}
        foods={foods}
        columns={{ visible: visibleColumns, onToggle: toggleColumn }}
      />
    </>
  );
});
