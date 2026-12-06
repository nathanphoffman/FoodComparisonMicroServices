import { ActivitySlider } from "./diet_settings/ActivitySlider";
import { DaysBetweenSlider } from "./diet_settings/DaysBetweenSlider";
import { PersonFields } from "./diet_settings/PersonFields";
import type { SettingsProps } from "./diet_settings/SettingsProps";

/** The person's daily calories, sex, age and weight, plus the two sliders that shape the whole-diet numbers. */
export function DietSettingsFields({ saved, onChange }: SettingsProps) {
  return (
    <>
      <PersonFields saved={saved} onChange={onChange} />
      <DaysBetweenSlider saved={saved} onChange={onChange} />
      <ActivitySlider saved={saved} onChange={onChange} />
    </>
  );
}
