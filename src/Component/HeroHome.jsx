import React, { useEffect, useState } from "react";
import video1 from "../assets/bg-1.mp4";
import video2 from "../assets/bg-2.mp4";

const HeroHome = () => {
  const [showFirst, setShowFirst] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirst((prev) => !prev);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gray-50 px-6 sm:px-12 lg:px-24 h-[85vh] border-b-4 border-blue-900">

      {/* Left Text Panel */}
      <div className="relative w-full lg:w-7/12 flex flex-col justify-center items-start text-left space-y-4">
        <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight whitespace-nowrap Ribeye_Marrow">
          Engineering <span className="drop-shadow-lg">Precision</span>
        </h1>
        <h2 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 drop-shadow-lg whitespace-nowrap">
          Hansol Simutech Solutions
        </h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 max-w-full sm:max-w-lg">
          Advanced CAD/CAE solutions for mechanical & industrial innovation.  
          We bring your ideas to life with precision, speed, and industrial expertise.
        </p>
        {/* Buttons: keep in one row and shrink text on small screens */}
        <div className="mt-6 flex flex-row flex-wrap gap-4 text-base sm:text-lg">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 sm:px-6 sm:py-3 rounded-full shadow-lg transition-all transform hover:scale-105 whitespace-nowrap">
            Get Started
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-5 py-2 sm:px-6 sm:py-3 rounded-full shadow-lg transition-all transform hover:scale-105 whitespace-nowrap">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Video Panel */}
      <div className="relative w-full lg:w-5/12 flex justify-center items-center mt-8 lg:mt-0 h-[30vh] sm:h-[30vh] md:h-[60vh] lg:h-[60vh]">
        <div className="relative w-full sm:w-96 h-full rounded-xl overflow-hidden border-4 border-red-500 shadow-2xl">
          <video
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              showFirst ? "opacity-100" : "opacity-0"
            }`}
            src={video1}
            autoPlay
            loop
            muted
            playsInline
          />
          <video
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              showFirst ? "opacity-0" : "opacity-100"
            }`}
            src={video2}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 sm:w-6 sm:h-6 border-2 border-blue-400 rounded-full animate-spin-slow opacity-20"
            style={{
              top: `${10 + i * 15}%`,
              left: `${5 + i * 12}%`,
              animationDuration: `${15 + i * 3}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroHome;
