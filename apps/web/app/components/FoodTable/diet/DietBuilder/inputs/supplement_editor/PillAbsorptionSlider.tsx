import { Slider } from "../../../../../Inputs/Slider";
import { SliderRow } from "../../../../../Inputs/SliderRow";

const PILL_ABSORPTION_STEP = 5;
const PILL_ABSORPTION_HELP =
  "The share of each pill's dose your body absorbs. Applied to every supplement, on top of the per-sitting limit for B12, calcium and vitamin C.";

type Props = {
  absorptionPercent: number;
  onChange: (absorptionPercent: number) => void;
};

/** Sets how much of each pill's dose the body absorbs. */
export function PillAbsorptionSlider({ absorptionPercent, onChange }: Props) {
  return (
    <SliderRow label={`Pill absorption: ${absorptionPercent}%`} title={PILL_ABSORPTION_HELP}>
      <Slider min={0} max={100} step={PILL_ABSORPTION_STEP} value={absorptionPercent} onChange={onChange} />
    </SliderRow>
  );
}
