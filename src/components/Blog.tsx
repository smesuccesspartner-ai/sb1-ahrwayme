import React from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

interface BlogProps {
  onPostSelect: (postId: string) => void;
  onViewAllBlogs: () => void;
  showFeaturedOnly?: boolean;
}

const Blog: React.FC<BlogProps> = ({ onPostSelect, onViewAllBlogs, showFeaturedOnly = false }) => {
  // Show only first 2 blogs as featured on main page
  const displayPosts = showFeaturedOnly ? blogPosts.slice(0, 2) : blogPosts;
  
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {showFeaturedOnly ? 'Featured Insights' : 'Industry Insights & News'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {showFeaturedOnly 
              ? 'Discover the latest developments in Attapulgite applications and industry expertise from our global team.'
              : 'Stay informed with the latest developments in Attapulgite applications, industry trends, and technical insights from our experts.'
            }
          </p>
        </div>
        
        <div className={`grid gap-8 ${showFeaturedOnly ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
          {displayPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.featuredImage}
                  alt={post.title}
                  loading="lazy"
                  decoding="sync"
                  fetchPriority="low"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{new Date(post.publishDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                  <Clock className="h-4 w-4 ml-4 mr-2" />
                  <span>{post.readTime} min read</span>
                </div>
                
                <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="h-4 w-4 mr-2" />
                    <span>{post.author}</span>
                  </div>
                  
                  <button 
                    onClick={() => onPostSelect(post.id)}
                    className="flex items-center text-purple-800 font-semibold hover:text-purple-900 transition-colors"
                  >
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        {showFeaturedOnly && (
          <div className="text-center mt-12">
            <button 
              onClick={onViewAllBlogs}
              className="bg-purple-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center mx-auto"
            >
              View All Blog Posts <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;