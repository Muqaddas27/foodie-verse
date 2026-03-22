import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Share2, Facebook, Twitter, Instagram } from 'lucide-react';
import { BLOG_POSTS, AUTHORS } from '../data';
import Newsletter from '../components/Newsletter';

export default function BlogPost() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);
  const author = AUTHORS.find(a => a.name === post?.author);

  if (!post) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-display font-bold mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-primary font-bold">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-dark/40"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="container mx-auto px-4 max-w-4xl">
            <span className="bg-primary text-white text-xs font-bold px-6 py-2 rounded-full uppercase tracking-widest mb-6 inline-block">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              {post.title}
            </h1>
            <div className="flex items-center justify-center space-x-6 text-white/90">
              <div className="flex items-center">
                <Calendar size={18} className="text-primary mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <User size={18} className="text-primary mr-2" />
                <span>By {post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20 bg-white dark:bg-[#121212] transition-colors duration-300">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
            <p className="text-2xl font-medium text-dark dark:text-white mb-10 leading-relaxed italic border-l-4 border-primary pl-8">
              {post.excerpt}
            </p>

            <h2 className="text-3xl font-display font-bold text-dark dark:text-white mt-12 mb-6">The Art of Flavor</h2>
            <p className="mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <img
              src={post.image}
              alt={post.title}
              className="mx-auto my-10 h-64 w-full max-w-3xl rounded object-cover md:h-80"
              referrerPolicy="no-referrer"
            />

            <h2 className="text-3xl font-display font-bold text-dark dark:text-white mt-12 mb-6">Essential Techniques</h2>
            <p className="mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            <div className="mx-auto my-10 grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
              <img
                src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80"
                alt="Recipe preparation"
                className="h-52 w-full rounded object-cover md:h-60"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=80"
                alt="Finished dish"
                className="h-52 w-full rounded object-cover md:h-60"
                referrerPolicy="no-referrer"
              />
            </div>

            <h2 className="text-3xl font-display font-bold text-dark dark:text-white mt-12 mb-6">Conclusion</h2>
            <p className="mb-8">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </div>

          {/* Share & Author */}
          <div className="mt-16 pt-10 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center space-x-4">
                <span className="font-bold text-dark dark:text-white">Share this article:</span>
                <div className="flex space-x-2">
                  <button className="w-10 h-10 rounded-full bg-fafafa dark:bg-[#1e1e1e] flex items-center justify-center hover:bg-primary hover:text-white transition-all text-dark dark:text-white">
                    <Facebook size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-fafafa dark:bg-[#1e1e1e] flex items-center justify-center hover:bg-primary hover:text-white transition-all text-dark dark:text-white">
                    <Twitter size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-fafafa dark:bg-[#1e1e1e] flex items-center justify-center hover:bg-primary hover:text-white transition-all text-dark dark:text-white">
                    <Instagram size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-fafafa dark:bg-[#1e1e1e] rounded border border-gray-100 dark:border-gray-800">
                <img
                  src={author?.image ?? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'}
                  alt={post.author}
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-sm font-bold text-dark dark:text-white">{post.author}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Food Blogger & Enthusiast</p>
                </div>
              </div>
            </div>
          </div>

          {/* Comments Section Placeholder */}
          <div className="mt-20">
            <h3 className="text-2xl font-display font-bold text-dark dark:text-white mb-8">Leave a Comment</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded bg-fafafa dark:bg-[#1e1e1e] border border-gray-100 dark:border-gray-800 focus:outline-none focus:border-primary text-dark dark:text-white" />
                <input type="email" placeholder="Your Email" className="w-full px-6 py-4 rounded bg-fafafa dark:bg-[#1e1e1e] border border-gray-100 dark:border-gray-800 focus:outline-none focus:border-primary text-dark dark:text-white" />
              </div>
              <textarea placeholder="Your Message" rows={6} className="w-full px-6 py-4 rounded bg-fafafa dark:bg-[#1e1e1e] border border-gray-100 dark:border-gray-800 focus:outline-none focus:border-primary text-dark dark:text-white"></textarea>
              <button className="bg-dark dark:bg-primary text-white px-6 py-2 rounded-full font-bold hover:bg-primary dark:hover:bg-secondary transition-all">Post Comment</button>
            </form>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}

