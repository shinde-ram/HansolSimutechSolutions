import React, { useState, useEffect } from 'react';
import {
  Play, ArrowRight, Users, Award, Target, Lightbulb, Globe,
  Star, CheckCircle, Rocket, Eye, Shield, Calendar,
  TrendingUp, Zap, Brain, BarChart3
} from 'lucide-react';
import logo from '../assets/Hansol_Logo.svg';

const HeroAbout = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentHighlight, setCurrentHighlight] = useState(0);

  const highlights = [
    { text: 'innovation', color: 'from-blue-500 to-cyan-500' },
    { text: 'expertise', color: 'from-purple-500 to-pink-500' },
    { text: 'excellence', color: 'from-emerald-500 to-teal-500' }
  ];

  const achievements = [
    { icon: <Award className="w-6 h-6" />, text: 'ISO 9001:2015 Certified' },
    { icon: <Star className="w-6 h-6" />, text: 'Industry Award Winner' },
    { icon: <Globe className="w-6 h-6" />, text: 'Global Recognition' },
    { icon: <CheckCircle className="w-6 h-6" />, text: '500+ Projects Delivered' }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Cycle through highlights
    const highlightInterval = setInterval(() => {
      setCurrentHighlight(prev => (prev + 1) % highlights.length);
    }, 3000);
    
    return () => clearInterval(highlightInterval);
  }, []);

  return (
    <section className="relative pt-20 pb-24 overflow-hidden min-h-screen flex items-center">
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50/50 to-pink-50/30" />
        
        {/* Animated background shapes */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-conic from-blue-400 via-purple-500 to-pink-400 rounded-full opacity-20 blur-3xl animate-spin" style={{ animationDuration: '25s' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-conic from-emerald-400 via-cyan-500 to-blue-400 rounded-full opacity-25 blur-3xl animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
        
        {/* Geometric patterns */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='M50 0l50 50-50 50L0 50z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-[100%]">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          
          {/* Logo Side - Enhanced */}
          <div className={`flex justify-center lg:justify-start transform transition-all duration-1500 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
          }`}>
            <div className="relative group">
              {/* Logo glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500  " />
              
              {/* Logo container */}
              <div className="relative group-hover:shadow-3xl transition-all ease-in-out duration-500">
                <img
                  src={logo}
                  alt="Hansol Simutech Logo"
                  className="w-64 sm:w-80 md:w-96 h-auto drop-shadow-lg  transition-transform duration-500"
                />
                
                {/* Decorative elements around logo */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-60 animate-pulse" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60 animate-pulse delay-500" />
                <div className="absolute top-1/2 -right-6 w-4 h-4 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full opacity-60 animate-pulse delay-1000" />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                Since 2017
              </div>
            </div>
          </div>

          {/* Content Side - Enhanced */}
          <div className={`text-center lg:text-left transform transition-all duration-1500 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
          }`}>
            {/* Main Title */}
            <h1 className="text-xl sm:text-5xl lg:text-5xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent whitespace-nowrap">
                Hansol Simutech Solutions
              </span>
            </h1>

            {/* Dynamic Description */}
            <div className="mb-8">
              <p className="text-lg sm:text-2xl text-gray-700 leading-relaxed mb-4 text-start md:text-center">
                Pioneering the future of engineering through{' '}
                <span className={`font-bold bg-gradient-to-r ${highlights[currentHighlight].color} bg-clip-text text-transparent transition-all duration-500`}>
                  {highlights[currentHighlight].text}
                </span>
                , advanced simulation, and transformative product development.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed text-start md:text-center">
                We empower industries to achieve breakthrough solutions with cutting-edge technology, 
                deep expertise, and an unwavering commitment to delivering exceptional results.
              </p>
            </div>

            {/* Achievement Badges */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {achievements.map((achievement, index) => (
                <div key={index} className={`flex items-center gap-3 bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/50 transform transition-all duration-700 hover:scale-105 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`} style={{ transitionDelay: `${index * 150 + 800}ms` }}>
                  <div className="text-blue-600">{achievement.icon}</div>
                  <span className="text-sm font-semibold text-gray-800">{achievement.text}</span>
                </div>
              ))}
            </div>

       
           
          </div>
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-40 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.4;
          }
          33% { 
            transform: translateY(-15px) rotate(120deg); 
            opacity: 0.7;
          }
          66% { 
            transform: translateY(8px) rotate(240deg); 
            opacity: 0.5;
          }
        }
        
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
        
        .bg-gradient-conic {
          background: conic-gradient(from 0deg, var(--tw-gradient-stops));
        }
        
        /* Enhanced hover effects */
        .group:hover {
          transform: perspective(1000px) rotateX(1deg) rotateY(1deg) scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default HeroAbout;