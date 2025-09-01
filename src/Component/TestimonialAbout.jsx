import React, { useEffect, useState } from "react";
import logo from "../assets/Hansol_Logo.svg";

const TestimonialAbout = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [progress, setProgress] = useState(0);

  const testimonials = [
    {
      quote:
        "Hansol Simutech transformed our product development process. Their expertise and dedication exceeded all expectations.",
      author: "Jennifer Martinez",
      position: "CTO",
      company: "TechFlow Industries",
      logo: logo,
    },
    {
      quote:
        "The level of innovation and attention to detail is remarkable. They delivered solutions we didn't even know were possible.",
      author: "Robert Kim",
      position: "Director of Engineering",
      company: "AeroSpace Solutions",
      logo: logo,
    },
    {
      quote:
        "Professional, reliable, and incredibly talented. Hansol Simutech is our go-to partner for complex engineering challenges.",
      author: "Lisa Thompson",
      position: "VP of Product Development",
      company: "ManufacturePro",
      logo: logo,
    },
    {
      quote:
        "They consistently deliver high-quality work on time. We value their partnership and expertise.",
      author: "Michael Johnson",
      position: "Head of R&D",
      company: "Innovatech",
      logo: logo,
    },
  ];

  useEffect(() => {
    let progressInterval;
    const interval = setInterval(() => {
      setFade(false); // fade out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 2) % testimonials.length);
        setFade(true); // fade in
        setProgress(0); // reset progress
      }, 300);
    }, 5000);

    progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2)); // fills in 5s
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-r from-gray-600 to-gray-600">
      <div className="max-w-6xl mx-auto px-6 text-center text-white">
        <h2 className="text-4xl font-bold mb-14">What Our Clients Say</h2>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-opacity duration-500 ${
            fade ? "opacity-100" : "opacity-0"
          }`}
        >
          {testimonials
            .slice(currentIndex, currentIndex + 2)
            .map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center"
              >
                {/* Logo */}
                {testimonial.logo && (
                  <img
                    src={testimonial.logo}
                    alt={`${testimonial.company} logo`}
                    className="h-20 w-20 object-contain mb-4 rounded-full border border-gray-200 bg-white p-2"
                  />
                )}

                {/* Quote */}
                <blockquote className="relative text-gray-800 italic leading-relaxed mb-6">
                  <span className="absolute -top-8 left-0 text-6xl text-black/10">
                    “
                  </span>
                  {testimonial.quote}
                </blockquote>

                {/* Author Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {testimonial.author}
                  </h3>
                  <p className="text-gray-600">
                    {testimonial.position},{" "}
                    <span className="font-medium text-gray-800">
                      {testimonial.company}
                    </span>
                  </p>
                </div>
              </div>
            ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/30 rounded-full mt-8 overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center mt-4 space-x-3">
          {Array.from({ length: Math.ceil(testimonials.length / 2) }).map(
            (_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index * 2);
                  setProgress(0);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex / 2 === index
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialAbout;
