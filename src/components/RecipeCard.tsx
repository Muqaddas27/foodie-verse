import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Recipe } from '../data';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const buildFallbackRecipeImage = (title: string) =>
    `https://placehold.co/1200x900/f3f4f6/1f2937?text=${encodeURIComponent(title)}`;

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const target = event.currentTarget;
    if (target.dataset.fallbackApplied === 'true') return;
    target.dataset.fallbackApplied = 'true';
    target.src = buildFallbackRecipeImage(recipe.title);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 dark:border-gray-800"
    >
      <Link to={`/recipe/${recipe.id}`} className="block relative overflow-hidden aspect-4/3">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={handleImageError}
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {recipe.category}
          </span>
        </div>
      </Link>
      <div className="p-6">
        <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center">
            <Clock size={14} className="mr-1 text-primary" />
            {recipe.time}
          </div>
          <div className="flex items-center">
            <BarChart size={14} className="mr-1 text-primary" />
            {recipe.difficulty}
          </div>
          <div className="flex items-center">
            <Flame size={14} className="mr-1 text-primary" />
            {recipe.calories} kcal
          </div>
        </div>
        <Link to={`/recipe/${recipe.id}`}>
          <h3 className="text-xl font-display font-bold text-dark dark:text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {recipe.title}
          </h3>
        </Link>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-2">
          {recipe.description}
        </p>
        <Link
          to={`/recipe/${recipe.id}`}
          className="inline-flex items-center text-sm font-bold text-dark dark:text-white hover:text-primary transition-colors"
        >
          Read Recipe
          <span className="ml-2">â†’</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default RecipeCard;

