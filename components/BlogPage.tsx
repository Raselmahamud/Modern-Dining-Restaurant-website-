import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

const BlogPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      
      {/* Header */}
      <div className="bg-gray-900 text-white py-20 px-4 text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Culinary Chronicles</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Stories, recipes, and insights from the Swaad kitchen.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Featured Post */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 mb-16 flex flex-col md:flex-row group cursor-pointer hover:shadow-2xl transition-all duration-300">
            <div className="w-full md:w-2/3 h-64 md:h-auto overflow-hidden">
                <img 
                    src={BLOG_POSTS[0].image} 
                    alt={BLOG_POSTS[0].title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>
            <div className="w-full md:w-1/3 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary font-bold text-sm mb-4">
                    <Tag size={16} />
                    <span>{BLOG_POSTS[0].category}</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">{BLOG_POSTS[0].title}</h2>
                <p className="text-gray-600 mb-6 line-clamp-3">{BLOG_POSTS[0].excerpt}</p>
                
                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <User size={16} />
                        <span>{BLOG_POSTS[0].author}</span>
                    </div>
                    <span className="text-sm text-gray-400">{BLOG_POSTS[0].date}</span>
                </div>
            </div>
        </div>

        {/* Recent Posts Grid */}
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 pl-2 border-l-4 border-primary">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(1).map((post) => (
                <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full group cursor-pointer">
                    <div className="h-56 overflow-hidden relative">
                        <img 
                            src={post.image} 
                            alt={post.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 flex items-center gap-1 shadow-sm">
                            <Tag size={12} className="text-primary" />
                            {post.category}
                        </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                            <Calendar size={14} />
                            <span>{post.date}</span>
                        </div>
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-1">{post.excerpt}</p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                            <span className="text-sm font-medium text-gray-500">By {post.author}</span>
                            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                Read More <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default BlogPage;