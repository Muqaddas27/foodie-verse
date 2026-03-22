import React from 'react';
import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { RECIPES } from '../data';

export default function InstagramGallery() {
  const images = RECIPES.slice(0, 12).map((recipe) => ({
    id: recipe.id,
    url: recipe.image,
    title: recipe.title,
  }));

  return (
    <section className="py-20 bg-white dark:bg-[#121212] transition-colors duration-300">
      <div className="container mx-auto px-4 mb-10 text-center">
        <h2 className="text-3xl font-display font-bold text-dark dark:text-white mb-2">Follow Us on Instagram</h2>
        <p className="text-primary font-medium">@foodieverse_official</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
        {images.map((img, idx) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: idx * 0.05 }}
            viewport={{ once: true }}
            className="relative group aspect-square overflow-hidden"
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Instagram size={32} className="text-white" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
