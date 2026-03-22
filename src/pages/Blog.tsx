import React from 'react';
import BlogCard from '../components/BlogCard';
import { BLOG_POSTS } from '../data';

export default function Blog() {
  return (
    <div className="pt-32 pb-20 bg-fafafa dark:bg-[#121212] min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-dark dark:text-white mb-4">FoodieVerse Blog</h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Discover cooking tips, kitchen guides, food travel stories, and the latest culinary trends from our expert chefs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <button className="bg-white dark:bg-[#1e1e1e] border-2 border-dark dark:border-gray-700 text-dark dark:text-white px-6 py-2 rounded-full font-bold hover:bg-dark dark:hover:bg-primary hover:text-white transition-all">
            Load More Articles
          </button>
        </div>
      </div>
    </div>
  );
}
