import { useQuery } from "@tanstack/react-query";
import type { DataRegion, RawFood } from "../types/FoodTableTypes";
import { loadWasm } from "./FoodTableWASMIntegration";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050";
const NO_FOODS: RawFood[] = [];

// Loads the WASM scorer and the foods together; the region is in the query string so the API returns that region's data.
async function fetchFoods(dataRegion: DataRegion): Promise<RawFood[]> {
  await loadWasm();
  const response = await fetch(`${API_URL}/api/foods?region=${dataRegion}`);

  if (!response.ok) throw new Error(`API error ${response.status}`);

  return response.json();
}

/** Loads the WASM module and the raw foods from the C# API, cached per data region so switching back is instant. */
export function useFoodData(dataRegion: DataRegion) {
  const { data, isPending, error } = useQuery({ queryKey: ["foods", dataRegion], queryFn: () => fetchFoods(dataRegion) });

  return { rawFoods: data ?? NO_FOODS, loadingApi: isPending, error: error ? String(error) : null };
}
