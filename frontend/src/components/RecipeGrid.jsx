"use client";
import UseFetch from "../hooks/use-fetch";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import React, { useEffect } from "react";
import RecipeCard from "./RecipeCard";

const RecipeGrid = ({
  type, // category or cuisine
  value, // actual categeory or  cuisine name
  fetchAction, // server action to fetch meals
  backLink,
}) => {
  const { data, loading, error, fn: fetchMeals } = UseFetch(fetchAction);

  useEffect(() => {
    if (value) {
      // Capitalize first letter of API Call
      const formattedValue = value.charAt(0).toUpperCase() + value.slice(1);
      fetchMeals(formattedValue);
    }
  }, [value]);

  const meals = data?.meals || [];
  const displayName = value.replace(/-/g, " "); // eg saudi-arabian to saudi arabian
  return (
    <div className="min-h-screen bg-stone-50 pt-16 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <Link
            href={backLink}
            className="inline-flex items-center gap-2 text-stone-600 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dasboard
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold text-stone-900 capitalize trackinh-tight leading-tight">
            {displayName}{" "}
            <span>{type === "cuisine" ? "Cuisines" : "Recipes"}</span>
          </h1>

          {!loading && meals.length > 0 && (
            <p className="text-stone-600 mb-2">
              {meals.length} {displayName}{" "}
              {type === "cuisine" ? "dishes" : "recipes"} to try
            </p>
          )}
        </div>

        {loading && (
          <div className="flex flex-col justify-center items-center py-20">
            <Loader2 className="w-10 h-10 text-orange-600 animate-spin mb-4" />
            <p className="text-stone-500">Loading...</p>
          </div>
        )}

        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {meals.map((meal, index) => {
              return (
                <RecipeCard recipe={meal} key={meal.idMeal} variant="grid" />
              );
            })}
          </div>
        )}

        {!loading && meals.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-stone-900 mb-2">
              No Recipes Food
            </h3>
            <p className="text-stone-500 mb-6">
              We couldn&apos;t find any {displayName}(" ")
            </p>

            <Link
              href={backLink}
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go back to explore page
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeGrid;
