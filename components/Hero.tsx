import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  navigateToPlanner: () => void;
}

const Hero: React.FC<HeroProps> = ({ navigateToPlanner }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
      title: "Exquisite Weddings",
      subtitle: "Crafting Memories That Last Forever",
      themeColor: "from-yellow-200"
    },
    {
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop",
      title: "Professional Seminars",
      subtitle: "Elevating Business Excellence",
      themeColor: "from-blue-200"
    },
    {
      image: "https://images.unsplash.com/photo-1530103862676-de3c9a59af57?q=80&w=2070&auto=format&fit=crop",
      title: "Legendary Parties",
      subtitle: "Celebrating Life's Milestones",
      themeColor: "from-purple-200"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image Slider */}
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transform transition-all duration-[2000ms] ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
          style={{ backgroundImage: `url("${slide.image}")` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
        {slides.map((slide, index) => (
           index === currentSlide && (
            <div key={index} className="flex flex-col items-center">
              <span className="text-primary font-serif italic text-xl md:text-2xl mb-4 animate-fade-in">
                {slide.subtitle}
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl animate-fade-in">
                {slide.title} <br/> 
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${slide.themeColor} to-primary`}>
                  Tailored To You
                </span>
              </h1>
            </div>
           )
        ))}
        
        <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-10 animate-fade-in opacity-90">
          From dream weddings to high-stakes corporate seminars, we bring your vision to life with flawless execution and artistic flair.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
          <button 
            onClick={navigateToPlanner}
            className="group bg-primary hover:bg-[#A06B3C] text-white px-8 py-4 rounded-full font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-primary/50"
          >
            Plan Your Event with AI
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all">
            Explore Services
          </button>
        </div>

        {/* Slider Indicators */}
        <div className="absolute bottom-10 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;