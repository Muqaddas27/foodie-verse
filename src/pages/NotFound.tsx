import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-fafafa dark:bg-[#121212] px-4 transition-colors duration-300">
      <div className="text-center">
        <h1 className="text-[150px] font-display font-bold text-primary leading-none">404</h1>
        <h2 className="text-4xl font-display font-bold text-dark dark:text-white mb-6">Oops! Page Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-10 text-lg">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="bg-dark dark:bg-primary text-white px-6 py-2 rounded-full font-bold hover:bg-primary dark:hover:bg-orange-600 transition-all inline-flex items-center space-x-2 shadow-xl"
        >
          <Home size={20} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
