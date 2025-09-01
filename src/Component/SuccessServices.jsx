import React from 'react'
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

const SuccessServices = () => {

     const caseStudies = [
    {
      title: "Automotive Engine Optimization",
      client: "Leading Auto Manufacturer",
      challenge: "Reduce engine weight while maintaining performance",
      solution: "Advanced CAE simulation and topology optimization",
      results: ["30% weight reduction", "15% performance improvement", "6 months faster development"],
      image: "case-study-1"
    },
    {
      title: "Aerospace Component Design",
      client: "Defense Contractor",
      challenge: "Design lightweight, high-strength aircraft component",
      solution: "Integrated CAD/CAE workflow with composite materials",
      results: ["40% weight savings", "200% strength increase", "$2M cost reduction"],
      image: "case-study-2"
    },
    {
      title: "Medical Device Development",
      client: "MedTech Startup",
      challenge: "Rapid prototype development for FDA approval",
      solution: "Complete product development and rapid prototyping",
      results: ["3-month timeline", "FDA approval achieved", "Successful market launch"],
      image: "case-study-3"
    }
  ];
  return (
    <div>
       <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real results from real projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white border-2 border-gray-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl mb-6 flex items-center justify-center">
                  <Award className="w-12 h-12 text-blue-600" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {study.title}
                </h3>
                
                <p className="text-blue-600 font-semibold mb-4">
                  {study.client}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-900">Challenge:</h4>
                    <p className="text-gray-600 text-sm">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Solution:</h4>
                    <p className="text-gray-600 text-sm">{study.solution}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Results:</h4>
                  <div className="space-y-2">
                    {study.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-gray-700 text-sm">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default SuccessServices
