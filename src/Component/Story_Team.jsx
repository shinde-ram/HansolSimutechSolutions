import React, { useState } from 'react'
import {
  Users, Award, Target, Lightbulb, Globe, Heart,
  TrendingUp, Shield, Zap, Star, ChevronRight,
  Play, ArrowRight, Building, Calendar, MapPin,
  Phone, Mail, Linkedin, Twitter, Instagram,
  CheckCircle, Rocket, Eye, Trophy, Handshake,
  Brain, Cog, BarChart3
} from 'lucide-react';
const Story_Team = () => {
      const [activeTab, setActiveTab] = useState('story');
    

      const timeline = [
    { year: '2010', title: 'Foundation', description: 'Started with a vision to revolutionize engineering simulation' },
    { year: '2013', title: 'First Major Project', description: 'Completed breakthrough automotive simulation project' },
    { year: '2016', title: 'Team Expansion', description: 'Grew to 10+ specialists across multiple disciplines' },
    { year: '2019', title: 'Technology Breakthrough', description: 'Developed proprietary simulation algorithms' },
    { year: '2022', title: 'Global Recognition', description: 'Won Industry Excellence Award for innovation' },
    { year: '2024', title: 'Future Ready', description: 'Expanding into AI-powered simulation and analysis' }
  ];
      const team = [
    {
      name: 'Sarah Chen',
      role: 'Chief Executive Officer',
      bio: 'Visionary leader with 15+ years in engineering and business strategy',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Head of Engineering',
      bio: 'Expert in advanced simulation and computational analysis',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Emily Johnson',
      role: 'Design Director',
      bio: 'Creative mastermind behind our most innovative product designs',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'David Park',
      role: 'Technology Lead',
      bio: 'Pioneering next-generation manufacturing and prototyping solutions',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      linkedin: '#',
      twitter: '#'
    }
  ];

    const TabContent = () => {
    switch(activeTab) {
      case 'story':
        return (
          <div className="space-y-8">
            <div className="prose prose-lg max-w-none">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Founded in 2010, Hansol Simutech began as a small team of passionate engineers with a big vision: 
                to revolutionize how products are designed, tested, and brought to market through advanced simulation technology.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                What started in a small office has grown into a leading simulation and engineering consultancy, 
                serving clients across automotive, aerospace, consumer products, and industrial manufacturing sectors.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, we continue to push the boundaries of what's possible, combining cutting-edge technology 
                with deep engineering expertise to help our clients create products that shape the future.
              </p>
            </div>
            
            {/* Timeline */}
            <div className="mt-12">
              <h4 className="text-2xl font-bold text-gray-900 mb-8">Our Journey</h4>
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-20 text-right">
                      <span className="text-2xl font-bold text-blue-600">{item.year}</span>
                    </div>
                    <div className="flex-shrink-0 w-4 h-4 bg-blue-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <h5 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h5>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'mission':
        return (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Mission & Vision</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To empower innovators worldwide by providing cutting-edge simulation and engineering solutions 
                  that accelerate product development, reduce costs, and enable breakthrough discoveries.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To be the global leader in simulation technology, transforming how products are conceived, 
                  designed, and manufactured for a sustainable and innovative future.
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'team':
  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900 mb-6">Meet Our Team</h3>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Our diverse team of experts brings together decades of experience in engineering, 
          design, and technology innovation.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <div key={index} className="group transition-all ease-in-out text-center">
            <div className="relative mb-6 overflow-hidden rounded-2xl shadow-lg">
              {/* Image */}
              <img 
                src={member.image} 
                alt={member.name}
                className="w-48 h-48 mx-auto object-cover rounded-2xl transform transition-transform duration-500 ease-out group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transform translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out rounded-2xl"></div>
              
              {/* Social links */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3 opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <a href={member.linkedin} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors duration-300">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href={member.twitter} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition-colors duration-300">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
            <p className="text-blue-600 font-medium mb-3">{member.role}</p>
            <p className="text-gray-600 text-sm">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Main Content Tabs */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex mb-16">
            <div className="bg-white flex   rounded-2xl p-2 shadow-lg border border-gray-200">
              {[
                { id: 'story', label: 'Our Story', icon: <Building className="hidden md:block w-5 h-5" /> },
                { id: 'mission', label: 'Mission & Vision', icon: <Target className="hidden md:block w-5 h-5" /> },
                { id: 'team', label: 'Our Team', icon: <Users className="hidden md:block w-5 h-5" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-2 md:px-8 py-2 md:py-4 rounded-xl font-normal md:font-semibold transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="bg-white rounded-3xl p-4 md:p-12 shadow-xl">
            <TabContent />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Story_Team
