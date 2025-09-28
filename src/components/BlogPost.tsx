import React from 'react';
import { ArrowLeft, Calendar, Clock, User, Share2, Tag } from 'lucide-react';
import { BlogPost as BlogPostType } from '../data/blogPosts';

interface BlogPostProps {
  post: BlogPostType;
  onBack: () => void;
}

const BlogPost: React.FC<BlogPostProps> = ({ post, onBack }) => {
  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);
    const description = encodeURIComponent(post.excerpt);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${title}&body=I thought you might find this article interesting: ${url}`;
        break;
    }
    
    if (shareUrl) {
      if (platform === 'email') {
        window.location.href = shareUrl;
      } else {
        window.open(shareUrl, '_blank', 'width=600,height=400');
      }
    }
  };

  const formatContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        // Handle headers
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-4xl font-bold text-gray-900 mb-6 mt-8">{line.substring(2)}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-3xl font-bold text-gray-900 mb-4 mt-8">{line.substring(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-2xl font-bold text-gray-900 mb-3 mt-6">{line.substring(4)}</h3>;
        }
        
        // Handle lists
        if (line.startsWith('- ')) {
          return (
            <li key={index} className="flex items-start mb-2">
              <div className="w-2 h-2 bg-purple-800 rounded-full mr-3 mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">{line.substring(2)}</span>
            </li>
          );
        }
        
        // Handle bold text with **
        if (line.includes('**')) {
          const parts = line.split('**');
          return (
            <p key={index} className="text-gray-700 mb-4 leading-relaxed">
              {parts.map((part, partIndex) => 
                partIndex % 2 === 1 ? <strong key={partIndex}>{part}</strong> : part
              )}
            </p>
          );
        }
        
        // Handle empty lines
        if (line.trim() === '') {
          return <div key={index} className="mb-2"></div>;
        }
        
        // Regular paragraphs
        return <p key={index} className="text-gray-700 mb-4 leading-relaxed">{line}</p>;
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={onBack}
          className="flex items-center text-purple-800 hover:text-purple-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Blog
        </button>

        <article className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-64 md:h-96 overflow-hidden">
            <img
              src={post.featuredImage}
              alt={post.title}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{new Date(post.publishDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>{post.readTime} min read</span>
              </div>
              
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>{post.author}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full">
                {post.category}
              </span>
              {post.tags.map((tag, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full flex items-center">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="prose prose-lg max-w-none">
              {formatContent(post.content)}
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Share2 className="h-5 w-5 text-gray-400 mr-2" />
                  <span className="text-gray-600">Share this article</span>
                </div>
                
                <div className="flex space-x-4">
                  <button 
                    onClick={() => handleShare('linkedin')}
                    className="text-purple-800 hover:text-purple-900 transition-colors hover:underline"
                  >
                    LinkedIn
                  </button>
                  <button 
                    onClick={() => handleShare('twitter')}
                    className="text-purple-800 hover:text-purple-900 transition-colors hover:underline"
                  >
                    X
                  </button>
                  <button 
                    onClick={() => handleShare('facebook')}
                    className="text-purple-800 hover:text-purple-900 transition-colors hover:underline"
                  >
                    Facebook
                  </button>
                  <button 
                    onClick={() => handleShare('email')}
                    className="text-purple-800 hover:text-purple-900 transition-colors hover:underline"
                  >
                    Email
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
        
        <div className="mt-12 bg-gradient-to-r from-purple-800 to-purple-900 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Interested in Our Attapulgite Products?</h3>
          <p className="text-purple-100 text-lg mb-6">
            Contact our team to discuss your specific requirements and get a customized quote.
          </p>
          <button className="bg-white text-purple-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;