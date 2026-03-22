import React from 'react';
import { motion } from 'framer-motion';

export default function Newsletter() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
              Join 50,000+ Food Lovers
            </h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed">
              Get the freshest recipes, cooking tips, and culinary inspiration delivered straight to your inbox every week. No spam, just deliciousness.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow px-6 py-4 rounded-full bg-white dark:bg-[#1e1e1e] text-dark dark:text-white border-none focus:outline-none focus:ring-4 focus:ring-white/20 transition-all"
                required
              />
              <button
                type="submit"
                className="bg-dark dark:bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-secondary transition-all shadow-xl"
              >
                Subscribe Now
              </button>
            </form>
           
          </motion.div>
        </div>
      </div>
    </section>
  );
}
