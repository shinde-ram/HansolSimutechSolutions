import React, { useState, useEffect } from 'react';
import {
  CheckCircle, Star, Award, Users,
  Shield, Target, Cog, Gauge, Wrench, Lightbulb,
  BarChart3, Settings, Car, Plane, Factory, Zap,
  Building, Cpu, Phone, Mail, Calendar, ArrowRight,
  Play, ChevronRight, ChevronDown, ChevronUp, Plus, Minus
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const HeroServices = () => {
  const [activeService, setActiveService] = useState(0);
  const [currentAnimation, setCurrentAnimation] = useState(0);

  // Featured services for rotation
  const featuredServices = [
    {
      icon: <Cog className="w-12 h-12" />,
      title: "3D CAD Design",
      subtitle: "Precision Modeling",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Gauge className="w-12 h-12" />,
      title: "CAE Analysis",
      subtitle: "Simulation & Optimization",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Drafting & Views",
      subtitle: "Multi-Angle Documentation",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Product Validation",
      subtitle: "Testing & Verification",
      color: "from-orange-500 to-red-500"
    }
  ];


  // Auto-rotate services
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % featuredServices.length);
      setCurrentAnimation((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-4 pb-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden ">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-green-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>

          {/* Floating geometric shapes */}
          <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-blue-400/30 rotate-45 animate-bounce"></div>
          <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-purple-400/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-green-400/30 rotate-12 animate-bounce delay-500"></div>
        </div>

        <div className="relative z-10 w-[100%] md:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 ">
          {/* Enhanced Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm ">
            <NavLink to="/" className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 flex items-center gap-1">
              Home
            </NavLink>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700 font-medium bg-blue-50 px-3 py-1 rounded-full">Services</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full">
            {/* Left Side - Content */}
            <div className="">

              {/* Main Heading */}
              <div className="pt-10">
                <h1 className="text-4xl md:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                    Engineering Services
                  </span>
                </h1>

                <p className="text-md md:text-lg text-gray-600 leading-relaxed max-w-2xl my-6">
                  Transform innovative concepts into market-ready products with our comprehensive
                  <span className="text-blue-600 font-semibold"> CAD/CAE solutions</span> and
                  <span className="text-purple-600 font-semibold"> precision engineering expertise</span>
                </p>
              </div>

              {/* Service Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-6">
                {/* Service Card */}
                <div className="group p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-300 hover:bg-white/80 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Cog className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">3D CAD Design</div>
                      <div className="text-gray-600 text-xs sm:text-sm">Precision Modeling</div>
                    </div>
                  </div>
                </div>

                <div className="group p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-300 hover:bg-white/80 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Gauge className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">CAE Simulation</div>
                      <div className="text-gray-600 text-xs sm:text-sm">Advanced Analysis</div>
                    </div>
                  </div>
                </div>

                <div className="group p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-300 hover:bg-white/80 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">Drafting & Views</div>
                      <div className="text-gray-600 text-xs sm:text-sm">Multi-Angle Documentation</div>
                    </div>
                  </div>
                </div>

                <div className="group p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-300 hover:bg-white/80 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">Product Validation</div>
                      <div className="text-gray-600 text-xs sm:text-sm">Testing & Verification</div>
                    </div>
                  </div>
                </div>
              </div>


              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8 ">
                <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
                  <span>Start Your Project</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                <button className="group border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-3 bg-white/80 backdrop-blur-sm">
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Watch Demo</span>
                </button>
              </div>
            </div>

            {/* Right Side - Interactive Visual */}
            <div className="relative ">
              {/* Main Service Display */}
              <div className="relative">
                {/* Background Glow */}
                <div className={`absolute  bg-gradient-to-r ${featuredServices[activeService].color} rounded-3xl blur-2xl opacity-20 animate-pulse`}></div>

                {/* Main Card */}
                <div className="relative  bg-white/90 backdrop-blur-xl rounded-3xl p-4 md:p-8 border border-white/50 shadow-2xl">
                  {/* Rotating Service Icon */}
                  <div className="text-center mb-4">
                    <div className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br ${featuredServices[activeService].color} rounded-2xl text-white mb-4 transform transition-all duration-1000 hover:scale-110 hover:rotate-12`}>
                      {featuredServices[activeService].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {featuredServices[activeService].title}
                    </h3>
                    <p className="text-blue-600 font-semibold">
                      {featuredServices[activeService].subtitle}
                    </p>
                  </div>

                  {/* Service Indicators */}
                  <div className="flex justify-center space-x-3 mb-4">
                    {featuredServices.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveService(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 mb-2 ${index === activeService
                            ? `bg-gradient-to-r ${featuredServices[index].color}`
                            : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                      />
                    ))}
                  </div>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-2 gap-6 ">
                    <div className="text-center  p-4 bg-blue-50/80 rounded-2xl border border-blue-100">
                      <div className="text-2xl font-bold text-blue-600 mb-1">90+</div>
                      <div className="text-sm text-blue-800">Projects</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50/80 rounded-2xl border border-purple-100">
                      <div className="text-2xl font-bold text-purple-600 mb-1">4+</div>
                      <div className="text-sm text-purple-800">Years Exp.</div>
                    </div>
                    <div className="text-center p-4 bg-green-50/80 rounded-2xl border border-green-100">
                      <div className="text-2xl font-bold text-green-600 mb-1">98%</div>
                      <div className="text-sm text-green-800">Satisfaction</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50/80 rounded-2xl border border-orange-100">
                      <div className="text-2xl font-bold text-orange-600 mb-1">10+</div>
                      <div className="text-sm text-orange-800">Industries</div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-400/30 rounded-lg rotate-45 animate-spin-slow"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400/30 rounded-full animate-bounce"></div>
                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-green-400/30 rotate-12 animate-pulse"></div>
              </div>

              {/* Industry Icons Orbit */}
              <div className="absolute inset-0 pointer-events-none">
                {[
                  { icon: <Car className="w-4 h-4" />, position: "top-8 right-8", delay: "0s" },
                  { icon: <Plane className="w-4 h-4" />, position: "top-1/2 right-0", delay: "1s" },
                  { icon: <Factory className="w-4 h-4" />, position: "bottom-8 right-8", delay: "2s" },
                  { icon: <Building className="w-4 h-4" />, position: "bottom-8 left-8", delay: "3s" },
                  { icon: <Zap className="w-4 h-4" />, position: "top-1/2 left-0", delay: "4s" },
                  { icon: <Cpu className="w-4 h-4" />, position: "top-8 left-8", delay: "5s" }
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`absolute ${item.position} w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 flex items-center justify-center text-gray-600 animate-bounce`}
                    style={{ animationDelay: item.delay, animationDuration: '3s' }}
                  >
                    {item.icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20 fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
          </svg>
        </div>
      </section>
    </div>
  );
};

export default HeroServices;