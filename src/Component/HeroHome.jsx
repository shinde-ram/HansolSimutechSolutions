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
    <section className="relative h-screen flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gray-50 px-6 lg:px-24 border-b-4 border-blue-900">

      {/* Left Text Panel */}
      <div className="relative w-full lg:w-[60%] flex flex-col items-start text-left mt-12 lg:mt-0">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight Ribeye_Marrow">
          Engineering <span className=" drop-shadow-lg">Precision</span>
        </h1>
        <h2 className="text-3xl  md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 drop-shadow-lg mt-3">
          Hansol Simutech Solutions
        </h2>
        <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-lg">
          Advanced CAD/CAE solutions for mechanical & industrial innovation.  
          We bring your ideas to life with precision, speed, and industrial expertise.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 text-2xl">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg transition-all transform hover:scale-105">
            Get Started
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-8 py-3 rounded-full shadow-lg transition-all transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Video Panel with Fancy Structure */}
      <div className="relative w-full lg:w-[40%] flex flex-col items-center justify-center mt-1 lg:mt-0">
        {/* Square Container */}
        <div className="relative w-80 h-80 md:w-[100%] md:h-[70vh] rounded-xl overflow-hidden border-4 border-red-500 shadow-2xl">
          {/* Video 1 */}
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
          {/* Video 2 */}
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

        {/* CTA Buttons below Video */}
        
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-6 h-6 border-2 border-blue-400 rounded-full animate-spin-slow opacity-20"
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
