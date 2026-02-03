"use client";

import { useParams } from "next/navigation";
import { getMealsByCategory } from "../../../../../../actions/mealdb.actions";
import RecipeGrid from "../../../../../components/RecipeGrid";

export default function CategoryPage() {
  const { category } = useParams();

  return (
    <RecipeGrid
      type="cuisine"
      value={category}
      fetchAction={getMealsByCategory}
      backLink="/dashboard"
    />
  );
}
