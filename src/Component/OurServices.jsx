import React, { useState, useEffect, useRef } from 'react'
import { ChevronDown,Cpu, Play, ArrowRight, Zap, Shield, Users, Cog, Gauge, Rocket, Target, Lightbulb } from 'lucide-react';

const OurServices = () => {
  const [activeService, setActiveService] = useState(0);
  const sectionRef = useRef(null);


  const services = [
    {
      icon: <Cog className="w-8 h-8" />,
      title: "3D CAD Design",
      description: "Advanced 3D modeling and design solutions using industry-leading software for precise product development and visualization.",
      color: "from-blue-500 to-cyan-500",
      delay: "0.1s"
    },
    {
      icon: <Gauge className="w-8 h-8" />,
      title: "CAE Simulation",
      description: "Comprehensive simulation and analysis services to predict product behavior, optimize performance, and reduce development costs.",
      color: "from-purple-500 to-pink-500",
      delay: "0.2s"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Rapid Prototyping",
      description: "Fast and accurate prototype development using cutting-edge technologies to validate designs and accelerate time-to-market.",
      color: "from-green-500 to-emerald-500",
      delay: "0.3s"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Product Development",
      description: "End-to-end product development services from concept to manufacturing, ensuring market-ready solutions.",
      color: "from-orange-500 to-red-500",
      delay: "0.4s"
    }
  ];


  return (
    <section 
      ref={sectionRef}
      className="relative py-5 pb-15 bg-gray-50 overflow-hidden h-full border-b-4 border-blue-900"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000`}>
          <div className="inline-flex items-center gap-2 bg-blue-100 rounded-full px-6 py-3 text-blue-600 text-sm mb-8">
            <Rocket className="w-6 h-6 animate-pulse" />
            Engineering Excellence at Scale
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight  ">
            Our <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent font-rubik">Solutions</span>
          </h2>
          
          <p className="text-md md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Comprehensive CAD & CAE engineering services that transform your innovative concepts 
            into market-ready products with precision and excellence
          </p>
        </div>

        {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
  {services.map((service, index) => (
    <div
      key={index}
      className={`group relative bg-white rounded-3xl p-6 border border-gray-200 hover:border-gray-300 transition-all duration-700 hover:-translate-y-2 overflow-hidden`}
      style={{ 
        transitionDelay: service.delay,
      }}
      onMouseEnter={() => setActiveService(index)}
    >
      {/* Hover Background Glow */}
      <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-20 rounded-3xl transition-all duration-500`}></div>
      
      <div className="relative z-10">
        {/* Icon */}
        <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl text-white mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-2xl group-hover:shadow-3xl`}>
          {service.icon}
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
          {service.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-6 text-sm">
          {service.description}
        </p>
        
        {/* Learn More Button */}
        <button className={`w-full bg-gradient-to-r ${service.color} text-white font-semibold py-2 px-4 rounded-xl transition-all duration-500 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm`}>
          Learn More
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  ))}
</div>


        {/* Bottom CTA */}
        <div className={`text-center transition-all duration-1000 delay-500 `}>
          <div className="bg-cyan-400 rounded-3xl p-8 max-w-4xl mx-auto shadow-lg">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your <span className="text-white font-extrabold ">Engineering Vision?</span>
            </h3>
            <p className="text-gray-600 mb-8 text-lg">
              Let's discuss how our expertise can accelerate your product development journey
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group relative bg-blue-500 text-white px-10 py-4 rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold text-lg overflow-hidden flex items-center gap-2">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button className="text-black font-medium flex items-center gap-2 transition-all duration-300 text-lg group">
                <div className="w-12 h-12 rounded-full border-2 border-blue-600 flex items-center justify-center transition-all duration-300">
                  <Play className="w-5 h-5" />
                </div>
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurServices;
