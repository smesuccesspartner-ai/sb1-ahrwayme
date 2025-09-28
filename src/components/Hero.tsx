import React from 'react';
import { ArrowRight, Zap, Shield, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/1238864/pexels-photo-1238864.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop&dpr=1')"
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">
            <span className="block text-white">Leading</span>
            <span className="block text-purple-300">Attapulgite Exporter</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed font-bold">
            ISO 9001:2015 certified attapulgite supplier serving Europe, Middle East, Asia, and Australia. Premium drilling mud, rheological modifiers, and industrial clay solutions for global markets.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#products" className="bg-purple-800 text-white px-8 py-4 rounded-lg font-bold hover:bg-purple-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
              Explore Products <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="#contact" className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-gray-900 transition-all duration-300">
              Get Quote
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <Zap className="h-12 w-12 text-purple-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Superior Quality</h3>
              <p className="text-gray-100 font-semibold">Premium grade materials with consistent quality standards</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <Shield className="h-12 w-12 text-purple-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Reliable Supply</h3>
              <p className="text-gray-100 font-semibold">Dependable delivery with global shipping capabilities</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
              <Award className="h-12 w-12 text-purple-100 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Expert Knowledge</h3>
              <p className="text-gray-100 font-semibold">Decades of experience in mineral science and applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;