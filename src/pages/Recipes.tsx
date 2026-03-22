import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { RECIPES } from '../data';
import { Filter, Search } from 'lucide-react';

export default function Recipes() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const authorFilter = searchParams.get('author') || '';
  const [activeFilter, setActiveFilter] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Vegan', 'Healthy Meals', 'Drinks'];

  const filteredRecipes = RECIPES.filter((recipe) => {
    const matchesCategory = activeFilter === 'All' || recipe.category === activeFilter;
    const matchesAuthor = !authorFilter || recipe.author === authorFilter;
    const matchesSearch =
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesAuthor && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-fafafa pt-32 pb-20 dark:bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-5xl font-display font-bold text-dark dark:text-white">
            {authorFilter ? `${authorFilter}'s Recipes` : 'Our Recipes'}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-gray-500 dark:text-gray-400">
            {authorFilter
              ? `Browse every published recipe from ${authorFilter}. Combine the author view with category filters or search to narrow the list quickly.`
              : "Explore our curated collection of delicious recipes, from quick breakfasts to gourmet dinners. Use the filters below to find exactly what you're looking for."}
          </p>

          {authorFilter && (
            <div className="mb-8 flex justify-center">
              <Link
                to="/recipes"
                className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-primary/10 px-6 py-2 font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
              >
                Clear Author Filter
              </Link>
            </div>
          )}

          <div className="relative mx-auto max-w-xl">
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded border border-gray-100 bg-white px-8 py-4 text-lg transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-gray-800 dark:bg-dark dark:text-white"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={24} />
            </div>
          </div>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-6 py-2 font-semibold transition-all ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-lg'
                  : 'border border-gray-100 bg-white text-dark hover:bg-gray-100 dark:border-gray-800 dark:bg-dark dark:text-white dark:hover:bg-gray-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-gray-500 dark:text-gray-400">
            Showing <span className="font-bold text-dark dark:text-white">{filteredRecipes.length}</span>
            {authorFilter ? <span> recipes by <span className="font-bold text-dark dark:text-white">{authorFilter}</span></span> : <span> recipes</span>}
          </p>
          <div className="flex items-center text-sm font-bold text-dark transition-colors hover:text-primary dark:text-white">
            <Filter size={18} className="mr-2" />
            Sort By: Newest
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="mb-2 text-2xl font-display font-bold text-dark dark:text-white">No recipes found</h3>
            <p className="text-gray-500 dark:text-gray-400">Try adjusting the author filter, category, or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
}
