import type { MealIdea } from "../types/content";
import { Sheet } from "./Sheet";

interface MealBottomSheetProps {
  meal: MealIdea;
  open: boolean;
  onClose: () => void;
}

export function MealBottomSheet({ meal, open, onClose }: MealBottomSheetProps) {
  return (
    <Sheet open={open} title={meal.title} onClose={onClose}>
      <div className="meal-sheet-layout">
        <p className="sheet-intro">{meal.body}</p>
        <section aria-labelledby="ingredients-heading">
          <h3 id="ingredients-heading">Ingredients</h3>
          <ul>
            {meal.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="steps-heading">
          <h3 id="steps-heading">Preparation</h3>
          <ol>
            {meal.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="serving-heading">
          <h3 id="serving-heading">Serving</h3>
          <p>{meal.servingSuggestion}</p>
        </section>
        {meal.allergens ? (
          <section aria-labelledby="allergens-heading">
            <h3 id="allergens-heading">Allergen notes</h3>
            <p>{meal.allergens.join(", ")}</p>
          </section>
        ) : null}
        {meal.safetyNotes ? (
          <section aria-labelledby="safety-heading">
            <h3 id="safety-heading">Safety</h3>
            <p>{meal.safetyNotes}</p>
          </section>
        ) : null}
        <section aria-labelledby="storage-heading">
          <h3 id="storage-heading">Storage</h3>
          <p>{meal.storageGuidance}</p>
        </section>
        <section aria-labelledby="adult-heading">
          <h3 id="adult-heading">Adult variation</h3>
          <p>{meal.adultVariation}</p>
        </section>
      </div>
    </Sheet>
  );
}
