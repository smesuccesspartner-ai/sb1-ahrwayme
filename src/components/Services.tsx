import React from 'react';
import { Settings, Microscope, Truck, Headphones as HeadphonesIcon } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Settings className="h-12 w-12" />,
      title: "Mining & Processing",
      description: "Fully integrated supply chain with our own mine and processing facility for cost-effective solutions.",
      color: "amber"
    },
    {
      icon: <Microscope className="h-12 w-12" />,
      title: "API Compliance",
      description: "ISO 9001:2015 certified processes with robust R&D program ensuring products meet global standards and API specifications.",
      color: "emerald"
    },
    {
      icon: <Truck className="h-12 w-12" />,
      title: "Global Export",
      description: "Experienced attapulgite exporter from India to Europe, Middle East, Asia, and Australia with reliable worldwide logistics network.",
      description: "Experienced attapulgite exporter to Europe, Middle East, Asia, and Australia with reliable worldwide logistics network.",
      color: "blue"
    },
    {
      icon: <HeadphonesIcon className="h-12 w-12" />,
      title: "Technical Support",
      description: "Expert consultation and ongoing support for all your Attapulgite applications.",
      color: "purple"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      amber: 'bg-purple-200 text-purple-800',
      emerald: 'bg-purple-200 text-purple-700',
      blue: 'bg-purple-200 text-purple-900',
      purple: 'bg-purple-200 text-purple-800'
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Complete attapulgite export solutions from India to global markets, backed by industry-leading expertise and integrated supply chain advantages for clients in Europe, Middle East, Asia, and Australia.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg text-center hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-2">
              <div className={`${getColorClasses(service.color)} p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Need a Custom Solution?</h3>
          <p className="text-purple-100 text-lg mb-6">
            Our team of Attapulgite specialists can develop tailored solutions for your specific industrial requirements.
          </p>
          <button className="bg-white text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
            Contact Our Experts
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;