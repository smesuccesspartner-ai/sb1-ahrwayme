import React from 'react';
import { Users, Globe, Beaker, Truck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Obsidian Minerals</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Trusted attapulgite exporter with advanced processing techniques and unwavering commitment to quality. Our ISO 9001:2015 certified processes ensure consistent excellence as we supply premium attapulgite to Europe, Middle East, Asia, and Australia for critical industrial applications including oil & gas, paint manufacturing, and cat litter production.
          </p>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mt-6">
            As the preferred attapulgite exporter, we provide cost-effective solutions across multiple industries through sustainable mining and advanced processing. With a fully integrated supply chain in India - owning our mine and processing facility - we control the entire production process, ensuring competitive export pricing and consistent quality for our international clients.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-purple-200 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Users className="h-8 w-8 text-purple-800" />
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">Expert Team</h4>
            <p className="text-gray-600">Geologists and materials scientists with deep industry knowledge</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-200 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Globe className="h-8 w-8 text-purple-800" />
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">Global Reach</h4>
            <p className="text-gray-600">Serving clients in over 40 countries worldwide</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-200 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Beaker className="h-8 w-8 text-purple-800" />
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">R&D Focus</h4>
            <p className="text-gray-600">Continuous innovation in mineral processing and applications</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-200 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Truck className="h-8 w-8 text-purple-800" />
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">Reliable Delivery</h4>
            <p className="text-gray-600">Efficient global logistics and reliable shipping</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;