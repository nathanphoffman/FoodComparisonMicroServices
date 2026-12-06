/** Nutrients that count double toward the daily need get a visible ×2 marker. */
export function MicronutrientRowLabel({ label, credit }: { label: string; credit: number }) {
  if (credit !== 2) return <>{label}</>;

  return (
    <>
      {label} <span className="text-amber-300">×2</span>
    </>
  );
}
