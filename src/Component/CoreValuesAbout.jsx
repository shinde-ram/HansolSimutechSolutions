import React from 'react'
import {
  Users, Award, Target, Lightbulb, Globe, Heart,
  TrendingUp, Shield, Zap, Star, ChevronRight,
  Play, ArrowRight, Building, Calendar, MapPin,
  Phone, Mail, Linkedin, Twitter, Instagram,
  CheckCircle, Rocket, Eye, Trophy, Handshake,
  Brain, Cog, BarChart3
} from 'lucide-react';

const CoreValuesAbout = () => {

     const values = [
    {
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge technology and creative solutions',
      icon: <Lightbulb className="w-12 h-12" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Excellence',
      description: 'Delivering superior quality in every project we undertake',
      icon: <Award className="w-12 h-12" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Integrity',
      description: 'Building trust through transparency and ethical practices',
      icon: <Shield className="w-12 h-12" />,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Collaboration',
      description: 'Working together to achieve extraordinary results',
      icon: <Handshake className="w-12 h-12" />,
      color: 'from-orange-500 to-red-500'
    }
  ];
  return (
    <div>
        {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our company culture
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className={`group text-center transform transition-all duration-700`} style={{ transitionDelay: `${index * 200}ms` }}>
                <div className="relative mb-8">
                  <div className={`w-24 h-24 mx-auto rounded-2xl bg-gradient-to-r ${value.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300`}>
                    {value.icon}
                  </div>
                  <div className={`absolute inset-0 w-24 h-24 mx-auto rounded-2xl bg-gradient-to-r ${value.color} blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CoreValuesAbout
