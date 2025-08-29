import React, { useState } from 'react'
import {CheckCircle, Star,Award,Users,
  Shield,
  Target,
  Cog,
  Gauge,
  Wrench,
  Lightbulb,
  BarChart3,
  Settings,
  Car,
  Plane,
  Factory,
  Zap ,
  Building,
  Cpu,
  Phone,
  Mail,
  Calendar,
  ArrowRight,
  Play,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus
} from 'lucide-react';

const ProjectForm = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        service: '',
        message: ''
      });

     const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };
  return (
    <div>
       <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Engineering Vision?
          </h2>
          <p className="text-xl text-blue-100 mb-12 leading-relaxed">
            Let's discuss how our expertise can accelerate your product development journey
          </p>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  <option value="" className="text-gray-900">Select Service</option>
                  <option value="cad" className="text-gray-900">3D CAD Design</option>
                  <option value="cae" className="text-gray-900">CAE Simulation</option>
                  <option value="prototyping" className="text-gray-900">Rapid Prototyping</option>
                  <option value="development" className="text-gray-900">Product Development</option>
                </select>
              </div>
              
              <textarea
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleFormChange}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                required
              />
              
              <button
                type="submit"
                className="w-full bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex items-center justify-center gap-2 text-white">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-white">
                <Mail className="w-5 h-5" />
                <span>info@hansolsimutech.com</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-white">
                <Calendar className="w-5 h-5" />
                <span>Schedule Consultation</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectForm
