import { PERCENT } from "@/lib/percent";

export function Slider({
  min = 0,
  max = 100,
  step,
  value,
  onChange,
}: {
  min?: number;
  max?: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * PERCENT;

  const setSlider = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(event.target.value));
  };

  return (
    <input
      className="w-full appearance-none cursor-pointer focus:outline-none"
      style={{
        background: `linear-gradient(to right, #3b82f6 ${pct}%, #e5e7eb ${pct}%)`,
      }}

      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={setSlider}
    ></input>
  );
}
