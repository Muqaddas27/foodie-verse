import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data';

export default function CategorySection() {
  return (
    <section className="py-20 bg-white dark:bg-dark">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">Explore</span>
            <h2 className="text-4xl font-display font-bold text-dark dark:text-white">Popular Categories</h2>
          </div>
          <Link to="/recipes" className="mt-5 inline-block text-primary font-bold hover:underline">View All Categories →</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to={`/recipes?category=${cat.name}`} className="block text-center">
                <div className="relative aspect-square rounded-full overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all duration-300 border-4 border-white dark:border-gray-800 group-hover:border-primary">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <h4 className="font-display font-bold text-dark dark:text-white group-hover:text-primary transition-colors">{cat.name}</h4>
                <p className="text-xs text-gray-400">{cat.count} Recipes</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
