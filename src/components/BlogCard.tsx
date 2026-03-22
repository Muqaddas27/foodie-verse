import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { BlogPost } from '../data';

interface BlogCardProps {
  post: BlogPost;
  masonry?: boolean;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, masonry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100 dark:border-gray-800"
    >
      <Link to={`/blog/${post.id}`} className="block relative overflow-hidden aspect-video">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-dark text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category}
          </span>
        </div>
      </Link>
      <div className="p-6">
        <div className="flex items-center space-x-4 text-xs text-gray-400 mb-3">
          <div className="flex items-center">
            <Calendar size={14} className="mr-1" />
            {post.date}
          </div>
          <div className="flex items-center">
            <User size={14} className="mr-1" />
            {post.author}
          </div>
        </div>
        <Link to={`/blog/${post.id}`}>
          <h3 className="text-xl font-display font-bold text-dark dark:text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-3">
          {post.excerpt}
        </p>
        <Link
          to={`/blog/${post.id}`}
          className="text-sm font-bold text-primary hover:text-secondary transition-colors"
        >
          Read More â†’
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;

