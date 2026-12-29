import type { MealIdea } from "../types/content";

interface MealRecipeProps {
  meal: MealIdea;
}

export function MealRecipe({ meal }: MealRecipeProps) {
  return (
    <div className="meal-sheet-layout">
      <section>
        <h3>Ingredients</h3>
        <ul>
          {meal.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>
      <section>
        <h3>Preparation</h3>
        <ol>
          {meal.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section>
        <h3>Serving</h3>
        <p>{meal.servingSuggestion}</p>
      </section>
      {meal.allergens ? (
        <section>
          <h3>Allergen notes</h3>
          <p>{meal.allergens.join(", ")}</p>
        </section>
      ) : null}
      {meal.safetyNotes ? (
        <section>
          <h3>Safety</h3>
          <p>{meal.safetyNotes}</p>
        </section>
      ) : null}
      <section>
        <h3>Storage</h3>
        <p>{meal.storageGuidance}</p>
      </section>
      <section>
        <h3>Adult variation</h3>
        <p>{meal.adultVariation}</p>
      </section>
    </div>
  );
}
