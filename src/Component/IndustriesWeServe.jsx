import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Rocket, Plane, Car, Factory, Home, FlaskConical } from 'lucide-react';

const IndustriesWeServe = () => {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setIsVisible(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const industries = [
    {
      name: "Aerospace",
      color: "from-blue-500 to-cyan-500",
      icon: <Plane className="w-6 h-6" />,
      description: "Advanced aerospace engineering solutions for aircraft design and simulation.",
    },
    {
      name: "Automotive",
      color: "from-red-500 to-orange-500",
      icon: <Car className="w-6 h-6" />,
      description: "Automotive design and simulation services for vehicle development.",
    },
    {
      name: "Petrochemical",
      color: "from-green-500 to-emerald-500",
      icon: <FlaskConical className="w-6 h-6" />,
      description: "Specialized solutions for petrochemical equipment design and optimization.",
    },
    {
      name: "Heavy Engineering",
      color: "from-purple-500 to-pink-500",
      icon: <Factory className="w-6 h-6" />,
      description: "Industrial-scale engineering for heavy machinery and manufacturing.",
    },
    {
      name: "Home Appliances",
      color: "from-yellow-500 to-amber-500",
      icon: <Home className="w-6 h-6" />,
      description: "Consumer appliance design and optimization for enhanced performance.",
    },
    {
      name: "Research & Development",
      color: "from-indigo-500 to-blue-500",
      icon: <FlaskConical className="w-6 h-6" />,
      description: "Cutting-edge R&D for innovative product development and technologies.",
    }
  ];

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className={`text-center transition-all duration-1000 mb-12 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 bg-blue-100 rounded-full px-4 py-2 text-blue-600 mb-4 text-sm sm:text-base font-medium">
            <Rocket className="w-6 h-6 sm:w-8 sm:h-8 animate-pulse" />
            Industries We Serve
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Industries We <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Transform</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Delivering specialized CAD & CAE engineering solutions across diverse industrial sectors.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group relative bg-white border border-gray-200 rounded-2xl p-6 shadow hover:shadow-lg hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              onMouseEnter={() => setActiveIndustry(index)}
            >
              <div className="relative z-10 text-center flex flex-col items-center">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${industry.color} rounded-xl text-white mb-4 shadow-md group-hover:scale-105 transition-transform duration-500`}>
                  {industry.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-cyan-500 group-hover:bg-clip-text transition-all duration-500 text-center">
                  {industry.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base mb-4 text-center">{industry.description}</p>

                {/* Learn More Button */}
                <button className={`w-full bg-gradient-to-r ${industry.color} text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg flex items-center justify-center gap-2 shadow hover:shadow-md text-sm sm:text-base transition-all duration-500`}>
                  Learn More
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center transition-all duration-1000">
          <div className="bg-blue-50 border border-gray-200 rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Transform Your <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Industry?</span>
            </h3>
            <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg max-w-2xl mx-auto">
              Partner with us to leverage cutting-edge engineering solutions tailored to your industry's unique challenges.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <button className="group relative bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full hover:shadow-lg hover:scale-105 font-semibold text-base sm:text-lg flex items-center justify-center gap-2 transition-all duration-300">
                Discuss Your Project
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <button className="text-blue-600 hover:text-blue-500 font-medium flex items-center gap-2 transition-all duration-300 text-base sm:text-lg">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
