import { SUPPLEMENT_INFO, SUPPLEMENT_KEYS, type SupplementKey } from "../../../../nutrition/FoodTableSupplements";

type Props = {
  onPick: (key: SupplementKey) => void;
};

/** A dropdown that adds a supplement as soon as one is chosen, then resets to its placeholder. */
export function SupplementPicker({ onPick }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span>Vitamins & supplements</span>
      <select
        value=""
        onChange={(event) => {
          if (event.target.value) onPick(event.target.value as SupplementKey);
        }}

        aria-label="Add a vitamin or mineral"
        className="border border-neutral-200 rounded px-2 py-1 text-sm text-neutral-700 bg-white"
      >
        <option value="">Add a vitamin…</option>
        {SUPPLEMENT_KEYS.map((key) => (
          <option key={key} value={key}>
            {SUPPLEMENT_INFO[key].label}
          </option>
        ))}

      </select>
    </div>
  );
}
