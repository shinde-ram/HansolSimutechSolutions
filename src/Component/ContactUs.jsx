import React, { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, Send, User, MessageSquare,
  Building, Calendar, Video, CheckCircle, ArrowRight,
  Shield, Globe, ChevronDown, Briefcase, Star
} from 'lucide-react';
import HeroContact from './HeroContact';
import CallOption from './CallOption';
import ProjectForm from './ProjectForm';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', phone: '', service: '', message: ''
  });
 

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };


 
  const services = [
    'Product Design & Development', 'Advanced Simulation (FEA/CFD)', 'Digital Twin Solutions',
    'AI-Powered Analysis', 'Prototyping & Testing', 'Consulting Services'
  ];

  const contactMethods = [
    {
      title: 'Call Sales',
      icon: <Phone className="w-8 h-8" />,
      value: '+1 (555) 123-4567',
      subtitle: '24/7 Available',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Email Team',
      icon: <Mail className="w-8 h-8" />,
      value: 'hello@hansolsimutech.com',
      subtitle: '2-hour response',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Book Meeting',
      icon: <Calendar className="w-8 h-8" />,
      value: 'Schedule Call',
      subtitle: 'Available today',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Live Chat',
      icon: <MessageSquare className="w-8 h-8" />,
      value: 'Chat Now',
      subtitle: 'Instant support',
      color: 'from-orange-500 to-orange-600'
    }
  ];


  return (
    <div className="min-h-screen bg-white">
      <HeroContact />
      {/* <CallOption /> */}
      <ProjectForm/>


      {/* Main Form & Info */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

                <h3 className="text-3xl font-bold mb-6">Speak to Experts</h3>
                <p className="text-blue-100 mb-8 text-lg">
                  Direct line to our engineering team. No sales pitch, just technical discussion.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Direct Line</div>
                      <div className="text-blue-100">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Engineering Team</div>
                      <div className="text-blue-100">engineering@hansolsimutech.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Video className="w-  6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Video Consultation</div>
                      <div className="text-blue-100">Book free 30-min call</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Global Offices</h3>

                <div className="flex space-x-2 mb-6">
                  {offices.map((office, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveOffice(index)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${activeOffice === index ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                      {office.city}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">{offices[activeOffice].address}</div>
                      <div className="text-sm text-gray-600">{offices[activeOffice].city}, {offices[activeOffice].country}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div className="font-medium text-gray-900">{offices[activeOffice].phone}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div className="font-medium text-gray-900">{offices[activeOffice].email}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <div className="text-3xl font-black text-blue-600 mb-2">2hr</div>
                  <div className="text-sm font-semibold text-gray-700">Response Time</div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <div className="text-3xl font-black text-purple-600 mb-2">500+</div>
                  <div className="text-sm font-semibold text-gray-700">Projects Done</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      

      {/* Final CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8">Ready to Innovate?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join 500+ companies who trust Hansol Simutech with their most challenging engineering projects.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            <button className="group bg-gradient-to-r from-blue-500 to-purple-500 text-white px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center justify-center gap-3">
                <Calendar className="w-6 h-6" />
                Schedule Free Consultation
              </span>
            </button>
            <button className="border-2 border-gray-500 text-gray-300 hover:border-white hover:text-white px-12 py-5 rounded-full text-xl font-bold transition-all duration-300">
              <span className="flex items-center justify-center gap-3">
                {/* <FileText className="w-6 h-6" /> */}
                Download Brochure
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Trust indicators */}
          <div className="grid md:grid-cols-3 gap-8 border-t border-gray-700 pt-12">
            <div className="text-center">
              <Clock className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h4 className="font-bold mb-2">Quick Response</h4>
              <p className="text-gray-400 text-sm">Average 2-hour response time for all inquiries</p>
            </div>
            <div className="text-center">
              <Shield className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h4 className="font-bold mb-2">Confidential</h4>
              <p className="text-gray-400 text-sm">Your project details are secure and protected</p>
            </div>
            <div className="text-center">
              <CheckCircle className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h4 className="font-bold mb-2">No Obligation</h4>
              <p className="text-gray-400 text-sm">Free consultation and project assessment</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;