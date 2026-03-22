import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AUTHORS, RECIPES } from '../data';

export default function ChefSection() {
  const chef = AUTHORS[0];
  const chefRecipes = RECIPES.filter((recipe) => recipe.author === chef.name);
  const spotlightRecipes = chefRecipes.slice(0, 3);

  return (
    <section className="overflow-hidden bg-fafafa py-20 dark:bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-6 top-10 h-28 w-28 rounded border-4 border-secondary/70"></div>
            <div className="absolute -right-4 bottom-10 hidden h-40 w-40 rounded bg-primary/15 lg:block"></div>
            <div className="relative z-10 mx-auto max-w-xl rounded-2xl bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.12)] dark:bg-[#1a1a1a] lg:mx-0">
              <div className="grid gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end">
                <div className="overflow-hidden rounded-2xl bg-[#eef3f7]">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="h-full min-h-105 w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-2xl bg-[#fff4ea] p-5 dark:bg-[#26201a]">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-primary">Chef Snapshot</p>
                  <h3 className="font-display text-2xl font-bold text-dark dark:text-white">{chef.role}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
                    Based around {chef.specialty.toLowerCase()} flavors, Olivia&apos;s kitchen style balances clean plating, bright herbs, and weeknight practicality.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-white px-4 py-3 dark:bg-[#1a1a1a]">
                      <p className="font-display text-xl font-bold text-dark dark:text-white">{chefRecipes.length}</p>
                      <p className="text-gray-500 dark:text-gray-400">Published recipes</p>
                    </div>
                    <div className="rounded-2xl bg-white px-4 py-3 dark:bg-[#1a1a1a]">
                      <p className="font-display text-xl font-bold text-dark dark:text-white">15+</p>
                      <p className="text-gray-500 dark:text-gray-400">Years experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-primary">Meet Our Featured Chef</span>
            <h2 className="mb-6 text-4xl font-display font-bold text-dark dark:text-white lg:text-5xl">
              {chef.name}
            </h2>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400">
              Executive Chef • {chef.specialty} Cuisine
            </p>
            <p className="mb-8 text-xl italic leading-relaxed text-gray-600 dark:text-gray-400">
              "{chef.bio}"
            </p>
            <div className="mb-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-[#1a1a1a]">
                <h4 className="mb-2 text-lg font-display font-bold text-dark dark:text-white">Specialty</h4>
                <p className="text-gray-500 dark:text-gray-400">{chef.specialty} Cuisine</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-[#1a1a1a]">
                <h4 className="mb-2 text-lg font-display font-bold text-dark dark:text-white">Experience</h4>
                <p className="text-gray-500 dark:text-gray-400">15+ Years Culinary Arts</p>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-[#1a1a1a]">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-primary">Olivia&apos;s Current Highlights</p>
              <div className="grid gap-3 md:grid-cols-3">
                {spotlightRecipes.map((recipe) => (
                  <div key={recipe.id} className="rounded-2xl border border-gray-100 px-4 py-3 dark:border-gray-800">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">{recipe.category}</p>
                    <p className="mt-2 font-semibold text-dark dark:text-white">{recipe.title}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={`/recipes?author=${encodeURIComponent(chef.name)}`}
                className="inline-flex items-center justify-center rounded-full bg-dark px-6 py-2 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary dark:bg-primary dark:hover:bg-secondary"
              >
                View All Recipes by Olivia
              </Link>
              <Link
                to="/authors"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 px-6 py-2 font-bold text-dark transition-colors duration-300 hover:border-primary hover:text-primary dark:border-gray-700 dark:text-white dark:hover:border-secondary dark:hover:text-secondary"
              >
                Meet All Authors
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
