import React from 'react';
import { AUTHORS } from '../data';
import { Instagram, Twitter, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Authors() {
  return (
    <div className="pt-32 pb-20 bg-fafafa dark:bg-[#121212] min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-dark dark:text-white mb-4">Meet Our Chefs</h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            The talented individuals behind FoodieVerse. Our team of professional chefs and nutritionists are dedicated to bringing you the best culinary content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {AUTHORS.map((author, idx) => (
            <motion.div
              key={author.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#1e1e1e] rounded overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group text-center p-8 border border-gray-100 dark:border-gray-800"
            >
              <div className="relative w-48 h-48 mx-auto mb-8">
                <div className="absolute inset-0 bg-primary rounded-full scale-105 opacity-20 group-hover:scale-110 transition-transform"></div>
                <img
                  src={author.image}
                  alt={author.name}
                  className="w-full h-full object-cover rounded-full relative z-10 border-4 border-white dark:border-gray-800"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-display font-bold text-dark dark:text-white mb-2">{author.name}</h3>
              <p className="text-primary font-bold text-sm uppercase tracking-widest mb-4">{author.role}</p>
              <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                {author.bio}
              </p>
              <div className="flex justify-center space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-fafafa dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-fafafa dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-fafafa dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Globe size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

