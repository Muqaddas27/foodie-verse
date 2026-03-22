import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RECIPES } from '../data';

export default function HeroSlider() {
  const featuredRecipes = RECIPES.filter(r => r.featured).slice(0, 5);
  const [current, setCurrent] = React.useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % featuredRecipes.length);
  const prev = () => setCurrent((prev) => (prev - 1 + featuredRecipes.length) % featuredRecipes.length);

  React.useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] overflow-hidden bg-dark">
      {featuredRecipes.map((recipe, idx) => (
        <div
          key={recipe.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="h-full w-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-dark/55"></div>
          </div>

          {/* Content */}
          <div className="container mx-auto px-4 h-full flex items-center justify-center relative z-20">
            <div className="max-w-3xl text-white text-center">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={idx === current ? { opacity: 1, y: 0 } : {}}
                className="inline-block bg-primary text-white text-xs font-bold px-6 py-2 rounded-full uppercase tracking-widest mb-6"
              >
                {recipe.category}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={idx === current ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-5xl lg:text-7xl font-display font-bold mb-6 leading-tight"
              >
                {recipe.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={idx === current ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-200 mb-8 line-clamp-2"
              >
                {recipe.description}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={idx === current ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="mb-10 flex items-center justify-center space-x-8"
              >
                <div className="flex items-center">
                  <Clock size={20} className="text-primary mr-2" />
                  <span className="font-medium">{recipe.time}</span>
                </div>
                <div className="flex items-center">
                  <User size={20} className="text-primary mr-2" />
                  <span className="font-medium">{recipe.author}</span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={idx === current ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <Link
                  to={`/recipe/${recipe.id}`}
                  className="inline-block rounded-full bg-primary px-6 py-2 text-lg font-bold text-white shadow-xl transition-all hover:bg-secondary"
                >
                  Read More
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute bottom-10 right-10 z-30 flex space-x-4">
        <button
          onClick={prev}
          className="w-14 h-14 rounded-full border-2 border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-dark transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          className="w-14 h-14 rounded-full border-2 border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-dark transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-10 left-10 z-30 flex space-x-2">
        {featuredRecipes.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === current ? 'w-12 bg-primary' : 'w-4 bg-white/30'
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
