import React, { useState, useEffect } from 'react';
import {
  CheckCircle, Users, Cog, BarChart3, Wrench, ArrowRight, ArrowDown
} from 'lucide-react';

const ProcessServices = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
    {
      title: "Consultation",
      description: "We start with understanding your requirements and project goals",
      icon: <Users className="w-6 h-6" />,
      details: "Initial meeting to discuss project scope, timeline, and technical requirements"
    },
    {
      title: "Design Phase",
      description: "Creating detailed designs and specifications based on your needs",
      icon: <Cog className="w-6 h-6" />,
      details: "3D modeling, technical drawings, and design documentation"
    },
    {
      title: "Analysis",
      description: "Comprehensive testing and validation through advanced simulation",
      icon: <BarChart3 className="w-6 h-6" />,
      details: "FEA, CFD, and other analytical methods to ensure optimal performance"
    },
    {
      title: "Prototyping",
      description: "Physical prototype development for real-world testing",
      icon: <Wrench className="w-6 h-6" />,
      details: "Rapid prototyping using latest 3D printing and machining technologies"
    },
    {
      title: "Delivery",
      description: "Final product delivery with complete documentation",
      icon: <CheckCircle className="w-6 h-6" />,
      details: "Manufacturing-ready files, documentation, and ongoing support"
    }
  ];

  // Auto change step every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % processSteps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-white border-b-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="relative inline-block text-3xl md:text-6xl font-extrabold text-blue-900 mb-4">
            Our Process
          </h2>
          <p className="text-lg text-gray-600 max-w-5xl mx-auto mt-4 leading-relaxed">
            We believe that every great product starts with a well-planned process.
            From the first conversation to final delivery, our streamlined workflow ensures
            <span className="font-semibold text-blue-700"> quality, precision, and efficiency </span>
            at every stage — so you can be confident in the results we deliver.
          </p>
        </div>

        {/* Process Flow */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {processSteps.map((step, index) => (
            <React.Fragment key={index}>
              <div
                className="relative text-center transition-all duration-700 ease-in-out transform w-full md:w-auto"
                style={{
                  transform: activeStep === index ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                <div
                  className={`w-16 h-16 mx-auto rounded-full border-4 flex items-center justify-center transition-all duration-700 ease-in-out ${
                    activeStep === index
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg'
                      : 'bg-white border-gray-300 text-gray-600'
                  }`}
                >
                  {step.icon}
                </div>
                <div className="mt-4 duration-700 ease-in-out">
                  <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-black text-sm">{step.description}</p>
                  <div
                    className={`mt-4 p-4 bg-blue-500 rounded-lg border border-blue-200 transition-all duration-700 ease-in-out ${
                      activeStep === index
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 -translate-y-4 pointer-events-none'
                    }`}
                  >
                    <p className="text-white text-sm">{step.details}</p>
                  </div>
                </div>
              </div>

              {/* Arrow - changes direction on mobile */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block">
                  <ArrowRight
                    className={`w-12 h-12 transition-colors duration-500 ${
                      activeStep === index ? 'text-blue-600' : 'text-blue-600'
                    }`}
                  />
                </div>
              )}
              {index < processSteps.length - 1 && (
                <div className="block md:hidden">
                  <ArrowDown
                    className={`w-8 h-8 transition-colors duration-500 ${
                      activeStep === index ? 'text-blue-600' : 'text-blue-600'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessServices;
