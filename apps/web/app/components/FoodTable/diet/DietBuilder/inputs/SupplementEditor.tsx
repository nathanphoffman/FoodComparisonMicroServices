import { dailyNeeds, type NutrientStandard } from "../../../nutrition/FoodTableRda";
import { SODIUM_KEY, SUPPLEMENT_INFO, type SupplementKey } from "../../../nutrition/FoodTableSupplements";

import { sodiumLimitMg } from "../../../nutrition/FoodTableTargets";
import { DEFAULT_PILLS_PER_WEEK, type Saved, type Supplement } from "../logic/DietSaved";
import { MultivitaminForm } from "./MultivitaminForm";
import { PillAbsorptionSlider } from "./supplement_editor/PillAbsorptionSlider";
import { SupplementPicker } from "./supplement_editor/SupplementPicker";
import { SupplementRowList } from "./supplement_editor/SupplementRowList";

type Props = {
  saved: Saved;

  /** Whose recommended intakes a supplement's % RDA is measured against. */
  standard: NutrientStandard;
  onChange: (patch: Partial<Saved>) => void;
};

/** Adds, edits and removes the vitamins and minerals taken as pills, and sets how much of each pill is absorbed. */
export function SupplementEditor({ saved, standard, onChange }: Props) {
  const needs = { ...dailyNeeds(standard, saved.sex, saved.age, saved.weightLb), [SODIUM_KEY]: sodiumLimitMg(standard, saved.sex) };

  const setSupplements = (supplements: Supplement[]) => onChange({ supplements });

  function addOne(key: SupplementKey) {
    setSupplements([
      ...saved.supplements,
      { key, dose: SUPPLEMENT_INFO[key].dailyValue, perWeek: DEFAULT_PILLS_PER_WEEK },
    ]);
  }

  return (
    <div className="flex flex-col gap-1.5 text-sm text-neutral-700">
      <SupplementPicker onPick={addOne} />
      <MultivitaminForm dailyNeeds={needs} onAdd={(added) => setSupplements([...saved.supplements, ...added])} />
      <PillAbsorptionSlider absorptionPercent={saved.pillAbsorption} onChange={(pillAbsorption) => onChange({ pillAbsorption })} />
      <SupplementRowList supplements={saved.supplements} dailyNeeds={needs} onChange={setSupplements} />
    </div>
  );
}
