import React, { useState, useEffect } from 'react';
import {
  Users, Award, Target, Lightbulb, Globe, Heart,
  TrendingUp, Shield, Zap, Star, ChevronRight,
  Play, ArrowRight, Building, Calendar, MapPin,
  Phone, Mail, Linkedin, Twitter, Instagram,
  CheckCircle, Rocket, Eye, Trophy, Handshake,
  Brain, Cog, BarChart3
} from 'lucide-react';
import HeroAbout from './HeroAbout';
import StatAbout from './StatAbout';
import Story_Team from './Story_Team';
import CoreValuesAbout from './CoreValuesAbout';
import TestimonialAbout from './TestimonialAbout';

const AboutUs = () => {
  return (
    <div className="min-h-screen">
      
      <HeroAbout/>
      <StatAbout/>
      <Story_Team/>
      <CoreValuesAbout/>
      <TestimonialAbout/>

    

   

      {/* Contact CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-8">Ready to Work Together?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can help bring your innovative ideas to life through 
            cutting-edge simulation and engineering solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="group bg-gradient-to-r from-blue-500 to-purple-500 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center justify-center gap-3">
                <Phone className="w-5 h-5" />
                Schedule a Call
              </span>
            </button>
            
            <button className="group border-2 border-gray-500 text-gray-300 hover:border-white hover:text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300">
              <span className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5" />
                Send a Message
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
          
          {/* Contact info */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 text-center">
            <div>
              <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Visit Us</h4>
              <p className="text-gray-400">123 Innovation Drive<br />Tech City, TC 12345</p>
            </div>
            
            <div>
              <Phone className="w-8 h-8 text-blue-400 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Call Us</h4>
              <p className="text-gray-400">+1 (555) 123-4567<br />Mon-Fri 9AM-6PM</p>
            </div>
            
            <div>
              <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Email Us</h4>
              <p className="text-gray-400">hello@hansolsimutech.com<br />support@hansolsimutech.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;