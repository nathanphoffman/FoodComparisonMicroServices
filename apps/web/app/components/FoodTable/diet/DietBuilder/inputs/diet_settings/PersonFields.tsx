import { NumberField } from "../../../../../Inputs/NumberField";
import { SelectField } from "../../../../../Inputs/SelectField";
import { MIN_RDA_AGE } from "../../../../nutrition/FoodTableRda";
import { positiveOrNull } from "../../logic/DietSaved";
import type { SettingsProps } from "./SettingsProps";

const MAX_AGE = 120;
const CALORIE_TARGET_STEP = 50;
const SEX_OPTIONS = [
  { value: "", label: "Not set" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
] as const;

/** The person's daily calories, sex, age and weight inputs. */
export function PersonFields({ saved, onChange }: SettingsProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-700">
      <CalorieTargetField saved={saved} onChange={onChange} />
      <SexField saved={saved} onChange={onChange} />
      <AgeField saved={saved} onChange={onChange} />
      <WeightField saved={saved} onChange={onChange} />
    </div>
  );
}

function CalorieTargetField({ saved, onChange }: SettingsProps) {
  return (
    <NumberField
      label="Total calories / day"
      value={saved.calorieTarget}
      widthClassName="w-24"
      min={0}
      step={CALORIE_TARGET_STEP}
      placeholder="2000"
      onChange={(text) => onChange({ calorieTarget: positiveOrNull(text) })}
    />
  );
}

function SexField({ saved, onChange }: SettingsProps) {
  return (
    <SelectField
      label="Sex"
      value={saved.sex ?? ""}
      options={[...SEX_OPTIONS]}
      onChange={(sex) => onChange({ sex: sex || null })}
    />
  );
}

function AgeField({ saved, onChange }: SettingsProps) {
  return (
    <NumberField
      label="Age"
      value={saved.age}
      widthClassName="w-16"
      min={MIN_RDA_AGE}
      max={MAX_AGE}
      title={`Adjusts your daily needs by age (${MIN_RDA_AGE} or older)`}
      onChange={(text) => {
        const age = positiveOrNull(text);
        onChange({ age: age && Math.round(age) });
      }}
    />
  );
}

function WeightField({ saved, onChange }: SettingsProps) {
  return (
    <NumberField
      label="Weight (lb)"
      value={saved.weightLb}
      widthClassName="w-20"
      min={0}
      title="Scales your vitamin and mineral needs (about weight^0.75) and sets your protein need (0.8 g per kg)"
      onChange={(text) => onChange({ weightLb: positiveOrNull(text) })}
    />
  );
}
