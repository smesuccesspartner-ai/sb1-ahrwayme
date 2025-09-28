import React from 'react';
import { ArrowRight, Gem, Layers, Zap, Wrench } from 'lucide-react';
import { productsData } from '../data/products';

interface ProductsProps {
  onProductSelect: (productId: string) => void;
}

const Products: React.FC<ProductsProps> = ({ onProductSelect }) => {
  const productIcons = [
    <Wrench className="h-8 w-8" />,
    <Layers className="h-8 w-8" />,
    <Gem className="h-8 w-8" />,
    <Zap className="h-8 w-8" />
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            High-quality Attapulgite products, engineered for 
            demanding applications across oil & gas, paint manufacturing, and industrial sectors.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {productsData.map((product, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.title}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-200 p-3 rounded-lg text-purple-800 mr-4">
                    {productIcons[index]}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{product.title}</h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>
                <ul className="space-y-2 mb-6">
                  {product.features.slice(0, 3).map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-purple-700 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => onProductSelect(product.id)}
                  className="flex items-center text-purple-800 font-semibold hover:text-purple-900 transition-colors"
                >
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;