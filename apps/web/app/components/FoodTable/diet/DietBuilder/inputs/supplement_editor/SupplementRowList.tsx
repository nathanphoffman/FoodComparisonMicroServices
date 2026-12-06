import type { Supplement } from "../../logic/DietSaved";
import { SupplementRow } from "../SupplementRow";

type Props = {
  supplements: Supplement[];
  dailyNeeds: Record<string, number>;
  onChange: (supplements: Supplement[]) => void;
};

/** One editable row per supplement. */
export function SupplementRowList({ supplements, dailyNeeds, onChange }: Props) {
  return (
    <>
      {supplements.map((supplement, index) => (
        <SupplementRow
          key={index}
          supplement={supplement}
          dailyNeed={dailyNeeds[supplement.key]}
          // Rewrites only the edited supplement and keeps the others in place.
          onChange={(patch) =>
            onChange(supplements.map((existing, position) => (position === index ? { ...existing, ...patch } : existing)))
          }

          // Removes by position, since two supplements can share a nutrient.
          onRemove={() => onChange(supplements.filter((_, position) => position !== index))}
        />
      ))}
    </>
  );
}
