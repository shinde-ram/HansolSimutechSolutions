import React from 'react'
import {
  Phone, Mail, MapPin, Clock, Send, User, MessageSquare,
  Building, Calendar, Video, CheckCircle, ArrowRight,
  Shield, Globe, ChevronDown, Briefcase, Star
} from 'lucide-react';

const CallOption = () => {
    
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
    <div>
        {/* Contact Methods */}
    <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Choose Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Preferred Method</span>
                </h2>
              </div>
    
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {contactMethods.map((method, index) => (
                  <div key={index} className="group cursor-pointer transform hover:-translate-y-2 transition-all duration-300">
                    <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 text-center">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${method.color} flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        {method.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{method.title}</h3>
                      <div className="text-lg font-semibold text-gray-800 mb-2">{method.value}</div>
                      <div className="text-sm text-green-600 font-medium">{method.subtitle}</div>
    
                      <button className={`w-full mt-6 bg-gradient-to-r ${method.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300`}>
                        Connect Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
    </div>
  )
}

export default CallOption
