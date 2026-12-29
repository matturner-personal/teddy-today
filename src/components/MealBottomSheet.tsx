import type { MealIdea } from "../types/content";
import { MealRecipe } from "./MealRecipe";
import { Sheet } from "./Sheet";

interface MealBottomSheetProps {
  meal: MealIdea;
  open: boolean;
  onClose: () => void;
}

export function MealBottomSheet({ meal, open, onClose }: MealBottomSheetProps) {
  return (
    <Sheet open={open} title={meal.title} onClose={onClose}>
      <p className="sheet-intro meal-sheet-intro">{meal.body}</p>
      <MealRecipe meal={meal} />
    </Sheet>
  );
}
