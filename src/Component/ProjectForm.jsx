import React, { useState } from 'react';
import { CheckCircle, Phone, Mail, Calendar, ArrowRight } from 'lucide-react';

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
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Transform Your Engineering Vision?
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
          Let's discuss how our expertise can accelerate your product development journey.
        </p>

        {/* Form Container */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleFormChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleFormChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
                required
              />
            </div>

            {/* Company & Service */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleFormChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              />
              <select
                name="service"
                value={formData.service}
                onChange={handleFormChange}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              >
                <option value="" className="text-gray-900">Select Service</option>
                <option value="cad" className="text-gray-900">3D CAD Design</option>
                <option value="cae" className="text-gray-900">CAE Simulation</option>
                <option value="prototyping" className="text-gray-900">Rapid Prototyping</option>
                <option value="development" className="text-gray-900">Product Development</option>
              </select>
            </div>

            {/* Message */}
            <textarea
              name="message"
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={handleFormChange}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none transition"
              required
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Contact Info */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-white text-sm sm:text-base">
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              <span>info@hansolsimutech.com</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>Schedule Consultation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectForm;
