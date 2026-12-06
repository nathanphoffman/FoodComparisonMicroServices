import { useState } from "react";
import type { BuilderFood } from "../DietMath";
import { loadSaved, type Saved, save } from "../DietSaved";

const SAVE_FAILED_MESSAGE =
  "Your diet couldn't be saved in this browser, so it will be lost on reload. Use Export Diet to keep a copy.";

/** The saved diet, kept in this browser. `problem` is what went wrong loading or saving it, for the user to read. */
export function useSavedDiet(storageKey: string, foods: BuilderFood[]) {
  const [loaded] = useState(() => loadSaved(storageKey, foods));
  const [saved, setSaved] = useState<Saved>(loaded.saved);
  const [problem, setProblem] = useState<string | null>(loaded.problem);

  // If the browser refuses the write, the diet still works but the user is told it won't survive a reload.
  function keep(next: Saved) {
    setSaved(next);

    try {
      save(storageKey, next);
    } catch (error) {
      console.error("Could not save the diet in this browser:", error);
      setProblem(SAVE_FAILED_MESSAGE);
    }
  }

  return { saved, problem, setProblem, keep };
}
