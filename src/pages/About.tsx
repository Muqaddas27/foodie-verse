import React from 'react';
import { motion } from 'framer-motion';
import Newsletter from '../components/Newsletter';
import { RECIPES } from '../data';

export default function About() {
  const galleryImages = RECIPES.slice(0, 8).map((recipe) => ({
    id: recipe.id,
    src: recipe.image,
    title: recipe.title,
  }));

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-75 flex items-center justify-center bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://picsum.photos/seed/about-hero/1920/1080"
            alt="About Us"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">Our Story</h1>
          <p className="text-primary font-bold uppercase tracking-widest">Passion for Food, Love for Life</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-display font-bold text-dark dark:text-white mb-8">Our Mission</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                FoodieVerse was born out of a simple idea: that everyone should have access to delicious, high-quality recipes that are easy to follow and rewarding to cook.
              </p>
              <p className="text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
                We believe that food is more than just sustenance; it's a way to connect with others, explore different cultures, and express creativity. Our mission is to inspire home cooks of all levels to get into the kitchen and create something wonderful.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-2">500+</h4>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Unique Recipes</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-2">100k+</h4>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Monthly Readers</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=800&fit=crop&auto=format&q=80" alt="Chef plating a fresh dish" className="rounded-2xl shadow-lg mt-12" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=800&fit=crop&auto=format&q=80" alt="Fresh seasonal ingredients" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Philosophy */}
      <section className="py-24 bg-fafafa dark:bg-[#121212] transition-colors duration-300">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-display font-bold text-dark dark:text-white mb-12">Our Kitchen Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 bg-white dark:bg-dark rounded-2xl shadow-sm border border-transparent dark:border-gray-800">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">ðŸŒ¿</span>
              </div>
              <h4 className="text-xl font-display font-bold text-dark dark:text-white mb-4">Fresh First</h4>
              <p className="text-gray-500 dark:text-gray-400">We prioritize seasonal, fresh ingredients to ensure the best flavor and nutrition in every dish.</p>
            </div>
            <div className="p-8 bg-white dark:bg-dark rounded-2xl shadow-sm border border-transparent dark:border-gray-800">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">ðŸ”ª</span>
              </div>
              <h4 className="text-xl font-display font-bold text-dark dark:text-white mb-4">Simple Skills</h4>
              <p className="text-gray-500 dark:text-gray-400">We break down complex techniques into easy-to-follow steps that anyone can master.</p>
            </div>
            <div className="p-8 bg-white dark:bg-dark rounded-2xl shadow-sm border border-transparent dark:border-gray-800">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">â¤ï¸</span>
              </div>
              <h4 className="text-xl font-display font-bold text-dark dark:text-white mb-4">Cook with Love</h4>
              <p className="text-gray-500 dark:text-gray-400">We believe the secret ingredient in any great meal is the passion and care put into it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-bold text-dark dark:text-white mb-12 text-center">Food Photography Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <motion.div
                key={image.id}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-2xl overflow-hidden shadow-md"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

