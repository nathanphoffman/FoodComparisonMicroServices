import { useEffect, useState } from "react";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { COLUMN_CONFIG } from "../../scoring/FoodTableDefaults";
import type { SortKey } from "../../scoring/FoodTableSort";
import type { ColConfig } from "../../types/FoodTableTypes";

/** Which columns are showing, and a toggle for one. `onActiveColsChange` hears about every change, in table order. */
export function useColumnVisibility(onActiveColsChange: (cols: ColConfig[]) => void) {
  // Starts with the columns marked visible by default.
  const [visibleColumns, setVisibleColumns] = useState<Set<SortKey>>(
    () => new Set(COLUMN_CONFIG.filter((column) => column.defaultVisible).map((column) => column.key)),
  );

  const isMobile = useIsMobile();

  // On mobile, start with a short column list; users can add more via Columns.
  useEffect(() => {
    if (!isMobile) return;
    const mobileCols = COLUMN_CONFIG.filter((column) => column.mobileVisible);
    setVisibleColumns(new Set(mobileCols.map((column) => column.key)));
    onActiveColsChange(mobileCols);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  function toggleColumn(key: SortKey) {
    const next = new Set(visibleColumns);

    if (next.has(key)) next.delete(key);
    else next.add(key);
    setVisibleColumns(next);
    onActiveColsChange(COLUMN_CONFIG.filter((column) => next.has(column.key)));
  }

  return { visibleColumns, toggleColumn };
}
