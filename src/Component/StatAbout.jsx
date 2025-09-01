import React, { useState, useEffect, useRef } from 'react'
import {
  Users, Award, Target, Lightbulb, Globe, Heart,
  TrendingUp, Shield, Zap, Star, ChevronRight,
  Play, ArrowRight, Building, Calendar, MapPin,
  Phone, Mail, Linkedin, Twitter, Instagram,
  CheckCircle, Rocket, Eye, Trophy, Handshake,
  Brain, Cog, BarChart3
} from 'lucide-react';

const StatAbout = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);

  const stats = [
    { 
      number: 500, 
      suffix: '+', 
      label: 'Projects Completed', 
      sublabel: 'Across 15+ Industries',
      icon: <Trophy className="w-10 h-10" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    { 
      number: 14, 
      suffix: '+', 
      label: 'Years Experience', 
      sublabel: 'Since 2010',
      icon: <Calendar className="w-10 h-10" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    },
    { 
      number: 98, 
      suffix: '%', 
      label: 'Client Satisfaction', 
      sublabel: 'Happy Clients',
      icon: <Heart className="w-10 h-10" />,
      color: 'from-pink-500 to-red-500',
      bgColor: 'from-pink-50 to-red-100'
    },
    { 
      number: 25, 
      suffix: '+', 
      label: 'Expert Engineers', 
      sublabel: 'Multi-disciplinary Team',
      icon: <Users className="w-10 h-10" />,
      color: 'from-emerald-500 to-green-500',
      bgColor: 'from-emerald-50 to-green-100'
    }
  ];

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateNumbers();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Animate numbers counting up
  const animateNumbers = () => {
    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.number / 60; // 60 frames for smooth animation
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.number) {
          current = stat.number;
          clearInterval(timer);
        }
        setAnimatedNumbers(prev => {
          const newNumbers = [...prev];
          newNumbers[index] = Math.floor(current);
          return newNumbers;
        });
      }, 30);
    });
  };

  return (
    <div>
      {/* Enhanced Stats Section */}
      <section 
        ref={sectionRef}
        className="relative py-10 overflow-hidden"
      >
        {/* Background Design */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50">
          {/* Animated background elements */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
          
          {/* Geometric pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
        </div>

        {/* Decorative borders */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-6 shadow-lg border border-gray-200">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="text-sm font-semibold text-gray-700">Proven Track Record</span>
              </div>

              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Excellence
                </span>
                <br />
                <span className="text-gray-800">in Numbers</span>
              </h2>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Our commitment to innovation and quality is reflected in every project we deliver
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group relative transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200 + 300}ms` }}
              >
                {/* Card Container */}
                <div className="relative h-full">
                  {/* Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500 transform scale-95 group-hover:scale-100`} />
                  
                  {/* Main Card */}
                  <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 group-hover:-translate-y-2">
                    
                    {/* Decorative corner */}
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} rounded-3xl rounded-tl-none opacity-10`} />
                    
                    {/* Icon with animated background */}
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-white shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                        {stat.icon}
                      </div>
                      
                      {/* Icon glow effect */}
                      <div className={`absolute inset-0 w-20 h-20 rounded-2xl bg-gradient-to-r ${stat.color} blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />
                      
                      {/* Pulsing ring */}
                      <div className={`absolute inset-0 w-20 h-20 rounded-2xl border-4 border-current opacity-20 animate-ping`} style={{ color: stat.color.split(' ')[1] }} />
                    </div>

                    {/* Animated Number */}
                    <div className="mb-4">
                      <div className="text-5xl md:text-6xl font-black text-gray-900 mb-2 leading-none">
                        <span className={`bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                          {isVisible ? animatedNumbers[index] : 0}{stat.suffix}
                        </span>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${stat.color} transition-all duration-2000 ease-out`}
                          style={{ 
                            width: isVisible ? '100%' : '0%',
                            transitionDelay: `${index * 200 + 500}ms`
                          }}
                        />
                      </div>
                    </div>

                    {/* Label */}
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {stat.label}
                    </h3>
                    
                    {/* Sublabel */}
                    <p className="text-sm text-gray-600 font-medium">
                      {stat.sublabel}
                    </p>

                    {/* Hover overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-300`} />
                    
                    {/* Success indicator */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <CheckCircle className={`w-6 h-6 text-green-500`} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-3 h-3 rounded-full bg-gradient-to-r ${stats[i % stats.length].color} opacity-30 animate-float`}
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${6 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </section>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.3;
          }
          33% { 
            transform: translateY(-20px) rotate(120deg); 
            opacity: 0.6;
          }
          66% { 
            transform: translateY(10px) rotate(240deg); 
            opacity: 0.4;
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          }
          50% { 
            box-shadow: 0 0 40px rgba(139, 92, 246, 0.5), 0 0 60px rgba(236, 72, 153, 0.3);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .shadow-3xl {
          box-shadow: 
            0 35px 60px -12px rgba(0, 0, 0, 0.25),
            0 0 30px rgba(139, 92, 246, 0.1);
        }
        
        /* Hover magnetic effect */
        .group:hover {
          transform: perspective(1000px) rotateX(2deg) rotateY(2deg) translateY(-8px);
        }
        
        /* Number scaling animation */
        .group:hover .text-5xl,
        .group:hover .text-6xl {
          transform: scale(1.1);
          transition: transform 0.3s ease;
        }
        
        /* Icon rotation on hover */
        .group:hover [class*="w-10"] {
          transform: scale(1.1) rotate(5deg);
          transition: transform 0.3s ease;
        }
      `}</style>
    </div>
  )
}

export default StatAbout