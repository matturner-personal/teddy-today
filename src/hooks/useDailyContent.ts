import { useEffect, useState } from "react";
import type { BaseDailyContent, DailyContentCategory } from "../types/content";
import { getStoredDailySelection } from "../utils/storage";

export function useDailyContent<T extends BaseDailyContent>(
  category: DailyContentCategory,
  items: T[],
  ageMonths: number,
  dateKey: string,
  refreshKey = 0
): T | undefined {
  const [selection, setSelection] = useState<T | undefined>(() =>
    getStoredDailySelection(category, items, ageMonths, dateKey)
  );

  useEffect(() => {
    setSelection(getStoredDailySelection(category, items, ageMonths, dateKey));
  }, [ageMonths, category, dateKey, items, refreshKey]);

  return selection;
}
