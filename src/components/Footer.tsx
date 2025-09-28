import React from 'react';
import { Mountain, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onProductSelect?: (productId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onProductSelect }) => {
  const handleProductClick = (productId: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onProductSelect) {
      onProductSelect(productId);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <h2 className="text-3xl font-bold text-white">Obsidian Minerals</h2>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your trusted ISO 9001:2015 certified attapulgite exporter, delivering excellence in API-grade clay products to Europe, Middle East, Asia, and Australia for critical industrial applications.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Products</h4>
            <ul className="space-y-3">
              <li><button onClick={(e) => handleProductClick('obsidrill', e)} className="text-gray-300 hover:text-purple-300 transition-colors text-left">OBSIDRILL™ Attapulgite</button></li>
              <li><button onClick={(e) => handleProductClick('obsigel', e)} className="text-gray-300 hover:text-purple-300 transition-colors text-left">OBSIGEL™ Attapulgite</button></li>
              <li><button onClick={(e) => handleProductClick('obsi-bleach', e)} className="text-gray-300 hover:text-purple-300 transition-colors text-left">OBSI-BLEACH™</button></li>
              <li><button onClick={(e) => handleProductClick('obsilitter', e)} className="text-gray-300 hover:text-purple-300 transition-colors text-left">OBSILITTER™</button></li>
            </ul>
          </div>

        </div>
      </div>
      
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 mb-4 md:mb-0">
              © 2024 Obsidian Minerals. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-purple-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-purple-300 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-purple-300 transition-colors">Certifications</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;