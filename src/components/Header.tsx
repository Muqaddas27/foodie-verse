import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Recipes', path: '/recipes' },
    { name: 'Dinner', path: '/dinner' },
    { name: 'Desserts', path: '/desserts' },
    { name: 'Healthy Meals', path: '/healthy' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white dark:bg-dark shadow-md py-3' : 'bg-white/80 dark:bg-dark/80 backdrop-blur-md py-5'
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-display font-bold text-primary">
          Foodie<span className="text-dark dark:text-white">Verse</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                location.pathname === link.path ? 'text-primary' : 'text-dark dark:text-gray-300'
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Theme Toggle */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Theme Toggle Switch */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-1 border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setTheme('light')}
              className={cn(
                "p-1.5 rounded-full transition-all",
                theme === 'light' ? "bg-white text-primary shadow-sm" : "text-gray-400 hover:text-gray-600"
              )}
              title="Light Mode"
            >
              <Sun size={16} />
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={cn(
                "p-1.5 rounded-full transition-all",
                theme === 'dark' ? "bg-dark text-primary shadow-sm" : "text-gray-400 hover:text-gray-300"
              )}
              title="Dark Mode"
            >
              <Moon size={16} />
            </button>
          </div>
          <Link
            to="/contact"
            className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-secondary transition-colors"
          >
            Subscribe
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-dark rounded-full"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-dark shadow-xl border-t border-gray-100 dark:border-gray-800 animate-in slide-in-from-top duration-300">
          <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-lg font-medium py-2 border-b border-gray-50 dark:border-gray-800',
                  location.pathname === link.path ? 'text-primary' : 'text-dark dark:text-white'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center justify-center pt-4">
              <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-1 border border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setTheme('light')}
                  className={cn(
                    "p-2 rounded-full transition-all",
                    theme === 'light' ? "bg-white text-primary shadow-sm" : "text-gray-400"
                  )}
                >
                  <Sun size={20} />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={cn(
                    "p-2 rounded-full transition-all",
                    theme === 'dark' ? "bg-dark text-primary shadow-sm" : "text-gray-400"
                  )}
                >
                  <Moon size={20} />
                </button>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-primary text-white w-full px-6 py-2 rounded-full font-semibold mt-4 text-center hover:bg-secondary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Subscribe
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
