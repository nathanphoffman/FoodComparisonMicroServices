import { useQuery } from "@tanstack/react-query";
import type { FoodDetails } from "@/lib/types";

async function fetchFoodDetails(slug: string, signal: AbortSignal): Promise<FoodDetails> {
  const response = await fetch(`/api/foods/${encodeURIComponent(slug)}/details`, { signal });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  return response.json();
}

/** Loads a food's notes and sources; `loadError` is set if that fails. */
export function useFoodDetails(slug: string) {
  const { data, error } = useQuery({
    queryKey: ["food-details", slug],
    queryFn: ({ signal }) => fetchFoodDetails(slug, signal),
  });

  return { details: data ?? null, loadError: error ? String(error) : null };
}
