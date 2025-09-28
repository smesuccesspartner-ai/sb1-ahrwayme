import React from 'react';
import { ArrowLeft, CheckCircle, Truck, Shield, Award } from 'lucide-react';

interface ProductDetailProps {
  product: {
    id: string;
    title: string;
    description: string;
    detailedDescription: string;
    features: string[];
    specifications: { label: string; value: string }[];
    applications: string[];
    benefits: string[];
    image: string;
  };
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={onBack}
          className="flex items-center text-purple-800 hover:text-purple-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img
              src={product.image}
              alt={product.title}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{product.title}</h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {product.detailedDescription}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {product.id === 'obsidrill' && (
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <Shield className="h-8 w-8 text-purple-800 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900">API Compliant</h4>
                  <p className="text-sm text-gray-600">Meets global standards</p>
                </div>
              )}
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <Award className="h-8 w-8 text-purple-800 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Premium Quality</h4>
                <p className="text-sm text-gray-600">Superior performance</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <Truck className="h-8 w-8 text-purple-800 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Fast Delivery</h4>
                <p className="text-sm text-gray-600">Global shipping</p>
              </div>
              {product.id !== 'obsidrill' && (
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <Shield className="h-8 w-8 text-purple-800 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900">Industry Grade</h4>
                  <p className="text-sm text-gray-600">High quality standards</p>
                </div>
              )}
            </div>

            <button className="bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-900 transition-colors">
              Request Quote
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h3>
            <ul className="space-y-3">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h3>
            <div className="space-y-4">
              {product.specifications.map((spec, index) => (
                <div key={index} className="border-b border-gray-200 pb-2">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">{spec.label}:</span>
                    <span className="text-gray-600">{spec.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Applications</h3>
            <ul className="space-y-3">
              {product.applications.map((application, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-purple-800 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{application}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-purple-800 to-purple-900 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Need Technical Support?</h3>
          <p className="text-purple-100 text-lg mb-6">
            Our team of specialists can help you determine the best application for your specific needs.
          </p>
          <button className="bg-white text-purple-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Our Experts
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;