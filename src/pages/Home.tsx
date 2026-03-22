import React from 'react';
import HeroSlider from '../components/HeroSlider';
import RecipeCard from '../components/RecipeCard';
import CategorySection from '../components/CategorySection';
import ChefSection from '../components/ChefSection';
import BlogCard from '../components/BlogCard';
import InstagramGallery from '../components/InstagramGallery';
import Newsletter from '../components/Newsletter';
import { RECIPES, BLOG_POSTS } from '../data';

export default function Home() {
  const trendingRecipes = RECIPES.filter(r => r.trending).slice(0, 8);
  const latestArticles = BLOG_POSTS.slice(0, 9);

  return (
    <div className="pt-20">
      <HeroSlider />

      {/* Trending Recipes */}
      <section className="py-20 bg-fafafa dark:bg-[#121212] transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">What's Hot</span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-dark dark:text-white">Trending Recipes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      <CategorySection />

      <ChefSection />

      {/* Latest Articles */}
      <section className="py-20 bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">From The Blog</span>
              <h2 className="text-4xl font-display font-bold text-dark dark:text-white">Latest Articles</h2>
            </div>
            <button className="mt-5 text-primary font-bold hover:underline">View All Posts →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen Tips */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">Kitchen Guide</span>
              <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">Cook Smarter Every Day</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Jump straight into practical methods you can apply tonight. These core techniques help
                you save time, improve flavor, and build confidence with every meal.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <p className="text-primary font-display text-2xl font-bold mb-1">01</p>
                  <p className="font-semibold">Prep First</p>
                  <p className="text-sm text-gray-400 mt-1">Measure and chop before the stove goes on.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <p className="text-primary font-display text-2xl font-bold mb-1">02</p>
                  <p className="font-semibold">Taste Often</p>
                  <p className="text-sm text-gray-400 mt-1">Season in layers, not all at once.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <p className="text-primary font-display text-2xl font-bold mb-1">03</p>
                  <p className="font-semibold">Rest & Serve</p>
                  <p className="text-sm text-gray-400 mt-1">Give proteins 5 minutes to lock in juices.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src="https://picsum.photos/seed/kitchen-guide/1200/900"
                  alt="Chef preparing ingredients"
                  className="w-full h-105 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <InstagramGallery />

      <Newsletter />
    </div>
  );
}
