import React, { useState } from 'react'

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden group"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1700&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Animated Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 transition-all duration-500 group-hover:from-black/50 group-hover:via-black/40 group-hover:to-black/60"></div>

      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-transparent to-emerald-600/20 animate-pulse"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-4 py-20 md:py-28 text-center text-white relative z-10 max-w-4xl">
        {/* Badge */}
        <div className="inline-block mb-6 animate-fade-in">
          <span className="bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm hover:bg-emerald-500/30 transition-all duration-300">
            ✈️ Discover Your Next Adventure
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6 animate-slide-down">
          <span className="animate-blink-colors">
            Explore the World with Us
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed animate-slide-up font-light max-w-2xl mx-auto">
          Curated trips, unforgettable experiences, and expert support every step of the way.
        </p>

        {/* CTA Buttons Container */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delayed">
          {/* Primary Button */}
          <a 
            href="#destinations" 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-2xl shadow-lg group/btn"
          >
            <span className="mr-2">🗺️</span>
            Explore Destinations
            <span className={`ml-2 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}>→</span>
          </a>

          {/* Secondary Button */}
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/60 text-white font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
          >
            <span className="mr-2">💬</span>
            Get in Touch
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce">
          <div className="text-emerald-300 text-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300">
            ⬇️
          </div>
          <p className="text-white/60 text-sm mt-2 group-hover:text-white/80 transition-colors duration-300">Scroll to explore</p>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-5 md:left-10 w-20 h-20 md:w-32 md:h-32 bg-emerald-500/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-10 right-5 md:right-10 w-24 h-24 md:w-40 md:h-40 bg-emerald-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-delayed {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes blink-colors {
          0% {
            color: #ffffff;
            text-shadow: 0 0 25px rgba(255, 255, 255, 0.9), 0 0 50px rgba(59, 130, 246, 0.6);
          }
          50% {
            color: #3b82f6;
            text-shadow: 0 0 25px rgba(59, 130, 246, 0.9), 0 0 50px rgba(255, 255, 255, 0.6);
          }
          100% {
            color: #ffffff;
            text-shadow: 0 0 25px rgba(255, 255, 255, 0.9), 0 0 50px rgba(59, 130, 246, 0.6);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out 0.2s both;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 0.8s ease-out 0.4s both;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-blink-colors {
          animation: blink-colors 8s ease-in-out infinite;
          font-weight: 900;
        }
      `}</style>
    </section>
  )
}
