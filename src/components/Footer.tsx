import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark dark:bg-[#0a0a0a] text-white pt-16 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* About Section */}
          <div>
            <Link to="/" className="text-3xl font-display font-bold text-primary mb-6 block">
              Foodie<span className="text-white">Verse</span>
            </Link>
            <p className="text-gray-400 dark:text-gray-500 mb-6 leading-relaxed">
              FoodieVerse is your ultimate destination for culinary inspiration. From quick weeknight dinners to decadent desserts, we bring you the best recipes from around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 dark:text-gray-500">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/recipes" className="hover:text-primary transition-colors">All Recipes</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Cooking Tips</Link></li>
              <li><Link to="/authors" className="hover:text-primary transition-colors">Our Chefs</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Top Recipes */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6">Top Recipes</h4>
            <ul className="space-y-4 text-gray-400 dark:text-gray-500">
              <li><Link to="/recipe/1" className="hover:text-primary transition-colors">Garlic Butter Shrimp Pasta</Link></li>
              <li><Link to="/recipe/2" className="hover:text-primary transition-colors">Mediterranean Chicken Bowl</Link></li>
              <li><Link to="/recipe/4" className="hover:text-primary transition-colors">Classic Margherita Pizza</Link></li>
              <li><Link to="/recipe/8" className="hover:text-primary transition-colors">Chocolate Lava Cake</Link></li>
              <li><Link to="/recipe/10" className="hover:text-primary transition-colors">Korean Fried Chicken</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6">Newsletter</h4>
            <p className="text-gray-400 dark:text-gray-500 mb-6">Subscribe to get the latest recipes and cooking tips delivered to your inbox.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              />
              <button className="w-full bg-primary hover:bg-secondary text-white font-bold px-6 py-2 rounded-full transition-colors">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>Â© 2024 FoodieVerse. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

