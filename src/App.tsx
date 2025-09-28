import React from 'react';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Blog from './components/Blog';
import BlogListing from './components/BlogListing';
import BlogPost from './components/BlogPost';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { productsData } from './data/products';
import { blogPosts } from './data/blogPosts';

function App() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(null);
  const [showBlogListing, setShowBlogListing] = useState<boolean>(false);
  
  const selectedProduct = selectedProductId 
    ? productsData.find(p => p.id === selectedProductId)
    : null;
    
  const selectedBlogPost = selectedBlogPostId 
    ? blogPosts.find(p => p.id === selectedBlogPostId)
    : null;

  const handleProductSelect = (productId: string) => {
    setSelectedProductId(productId);
    setSelectedBlogPostId(null);
    setShowBlogListing(false);
    window.scrollTo(0, 0);
  };
  
  const handleBlogPostSelect = (postId: string) => {
    setSelectedBlogPostId(postId);
    setSelectedProductId(null);
    setShowBlogListing(false);
    window.scrollTo(0, 0);
  };

  const handleViewAllBlogs = () => {
    setShowBlogListing(true);
    setSelectedProductId(null);
    setSelectedBlogPostId(null);
    window.scrollTo(0, 0);
  };

  const handleBackToProducts = () => {
    setSelectedProductId(null);
    // Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleBackToBlog = () => {
    setSelectedBlogPostId(null);
    setShowBlogListing(false);
    // Scroll to blog section
    const blogSection = document.getElementById('blog');
    if (blogSection) {
      blogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleBackFromBlogListing = () => {
    setShowBlogListing(false);
    // Scroll to blog section
    const blogSection = document.getElementById('blog');
    if (blogSection) {
      blogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigation = (section: string) => {
    // Reset all states to go back to main page
    setSelectedProductId(null);
    setSelectedBlogPostId(null);
    setShowBlogListing(false);
    
    // Wait for state to update, then scroll to section
    setTimeout(() => {
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 100);
  };

  if (showBlogListing) {
    return (
      <div className="min-h-screen">
        <Header onNavigate={handleNavigation} />
        <BlogListing onPostSelect={handleBlogPostSelect} onBack={handleBackFromBlogListing} />
        <Footer />
      </div>
    );
  }

  if (selectedBlogPost) {
    return (
      <div className="min-h-screen">
        <Header onNavigate={handleNavigation} />
        <BlogPost post={selectedBlogPost} onBack={handleBackToBlog} />
        <Footer onProductSelect={handleProductSelect} />
      </div>
    );
  }

  if (selectedProduct) {
    return (
      <div className="min-h-screen">
        <Header onNavigate={handleNavigation} />
        <ProductDetail product={selectedProduct} onBack={handleBackToProducts} />
        <Footer onProductSelect={handleProductSelect} />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header onNavigate={handleNavigation} />
      <Hero />
      <About />
      <Products onProductSelect={handleProductSelect} />
      <Services />
      <Blog onPostSelect={handleBlogPostSelect} onViewAllBlogs={handleViewAllBlogs} showFeaturedOnly={true} />
      <Contact />
      <Footer onProductSelect={handleProductSelect} />
    </div>
  );
}

export default App;