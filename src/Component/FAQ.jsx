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

const FAQ = () => {
      const [openFaq, setOpenFaq] = useState(null);
    

    const faqs = [
    {
      question: "What CAD software do you specialize in?",
      answer: "We work with industry-leading software including SolidWorks, CATIA, NX, Creo, and AutoCAD. Our team is proficient in selecting the right tool for your specific project requirements."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity. Simple designs can be completed in 1-2 weeks, while complex product development projects may take 3-6 months. We provide detailed timelines during consultation."
    },
    {
      question: "Do you provide manufacturing support?",
      answer: "Yes, we offer manufacturing-ready deliverables including detailed drawings, specifications, and can coordinate with manufacturing partners to ensure smooth production."
    },
    {
      question: "What industries do you serve?",
      answer: "We serve automotive, aerospace, manufacturing, energy, construction, electronics, and many other industries. Our diverse experience allows us to adapt to various sector requirements."
    },
    {
      question: "Do you offer training services?",
      answer: "Yes, we provide comprehensive training programs for CAD/CAE software, design best practices, and simulation techniques tailored to your team's needs."
    }
  ];
  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about our services
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <button
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                  {openFaq === index ? (
                    <Minus className="w-5 h-5 text-gray-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                
                {openFaq === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
