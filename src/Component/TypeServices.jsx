import React from 'react'
import { CheckCircle, Star, Shield, Target, Cog, Gauge } from 'lucide-react';
import cad_design from "../assets/cad-design.jpg";
import cae_design from "../assets/cae-design.jpg";
import pd from "../assets/product_making.jpg";
import drafting from "../assets/drafting.jpg";

const TypeServices = () => {
  const mainServices = [
    {
      icon: <Cog className="w-8 h-8" />,
      title: "CAD Design Services",
      description: "Professional 3D CAD modeling and drafting for precise engineering solutions.",
      details:
        "We offer a full range of CAD design services including Sketchers, Drafting, Part Modeling, Sheet Metal, Surfacing, and Assembly. Our team ensures precision, compliance with industry standards, and easy manufacturability.",
      benefits: [
        "High-precision modeling",
        "Complete workbench expertise",
        "Industry-standard drafting",
        "Optimized for manufacturing"
      ],
      color: "from-blue-500 to-cyan-500",
      image: cad_design
    },
    {
      icon: <Gauge className="w-8 h-8" />,
      title: "CAE Analysis Services",
      description: "Advanced engineering analysis to predict and enhance product performance.",
      details:
        "Our CAE expertise includes Meshing, FE Modelling, Static Structural Analysis, Dynamic Analysis, Thermal & Thermo-Structural Analysis, Modal Analysis, and Fatigue Analysis.",
      benefits: [
        "Accurate performance prediction",
        "Risk reduction before production",
        "Enhanced durability and safety",
        "Cost savings on prototyping"
      ],
      color: "from-purple-500 to-pink-500",
      image: cae_design
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Drafting & Views",
      description: "Detailed 2D drafting with multiple view creation for manufacturing.",
      details:
        "We create accurate drafting for engineering drawings including orthographic, isometric, section, and detailed views. Perfect for manufacturing documentation and compliance.",
      benefits: [
        "Clear manufacturing-ready drawings",
        "Multiple view generation",
        "Precise tolerancing",
        "Industry-standard formats"
      ],
      color: "from-green-500 to-emerald-500",
      image: drafting
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Product Development",
      description: "From concept to market-ready product with engineering excellence.",
      details:
        "We manage the complete product development cycle — from CAD design and CAE validation to prototyping and manufacturing support.",
      benefits: [
        "End-to-end development",
        "Validated engineering",
        "Market readiness",
        "Quality assurance"
      ],
      color: "from-orange-500 to-red-500",
      image: pd
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {mainServices.map((service, index) => (
          <div className=''>
          <div
            key={index}
            className={`flex flex-col lg:flex-row ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            } items-center gap-12`}
          >
            {/* Image */}
            <div className="lg:w-1/2">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 text-blue-700 text-sm font-semibold mb-6">
                <Star className="w-4 h-4" />
                Featured Service
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {service.title}
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {service.details}
              </p>

              <div className="space-y-4 mb-8">
                <h3 className="text-xl font-semibold text-gray-900">Key Benefits:</h3>
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Get Started
              </button>
            </div>
          </div>
          <div className='flex items-center justify-center mt-5 '>

            <span className='text-xl text-red-600'>-----</span>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TypeServices;
