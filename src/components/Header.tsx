import React, { useState } from 'react';
import { Menu, X, Mountain } from 'lucide-react';

interface HeaderProps {
  onNavigate?: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (section: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(section);
    } else {
      // Fallback for same-page navigation
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <img 
              src="/Blue Modern Multimedia Business Invoice (1).png" 
              alt="Obsidian Minerals Logo" 
              loading="eager"
              decoding="sync"
              className="h-56 w-auto"
            />
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button onClick={(e) => handleNavClick('home', e)} className="text-gray-700 hover:text-purple-800 transition-colors duration-200">Home</button>
            <button onClick={(e) => handleNavClick('about', e)} className="text-gray-700 hover:text-purple-800 transition-colors duration-200">About</button>
            <button onClick={(e) => handleNavClick('products', e)} className="text-gray-700 hover:text-purple-800 transition-colors duration-200">Products</button>
            <button onClick={(e) => handleNavClick('services', e)} className="text-gray-700 hover:text-purple-800 transition-colors duration-200">Services</button>
            <button onClick={(e) => handleNavClick('blog', e)} className="text-gray-700 hover:text-purple-800 transition-colors duration-200">Blog</button>
            <button onClick={(e) => handleNavClick('contact', e)} className="text-gray-700 hover:text-purple-800 transition-colors duration-200">Contact</button>
          </nav>
          
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button onClick={(e) => handleNavClick('home', e)} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-800">Home</button>
              <button onClick={(e) => handleNavClick('about', e)} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-800">About</button>
              <button onClick={(e) => handleNavClick('products', e)} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-800">Products</button>
              <button onClick={(e) => handleNavClick('services', e)} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-800">Services</button>
              <button onClick={(e) => handleNavClick('blog', e)} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-800">Blog</button>
              <button onClick={(e) => handleNavClick('contact', e)} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-purple-800">Contact</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;