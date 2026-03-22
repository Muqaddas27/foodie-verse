import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { RECIPES } from '../data';

export default function HealthyMeals() {
  const healthyRecipes = RECIPES.filter(r => r.category === 'Healthy Meals' || r.tags.includes('Healthy'));

  return (
    <div className="pt-32 pb-20 bg-fafafa dark:bg-[#121212] min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">Category</span>
          <h1 className="text-5xl font-display font-bold text-dark dark:text-white mb-4">Healthy Meals</h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Nutritious, balanced, and delicious recipes designed to fuel your body and satisfy your cravings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {healthyRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
}
