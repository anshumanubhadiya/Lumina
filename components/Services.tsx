import React from 'react';
import { Briefcase, Cake, Heart, Music, Users, Wine, Sparkles } from 'lucide-react';

const services = [
  {
    title: "Weddings & Unions",
    description: "From intimate elopements to grand ballrooms. We specialize in creating romantic, stress-free days tailored to your love story.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
    color: "text-rose-500"
  },
  {
    title: "Business Seminars",
    description: "Professional setups for conferences, seminars, and workshops. We handle AV, catering, and logistics for seamless execution.",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
    color: "text-blue-600"
  },
  {
    title: "Birthday Bashes",
    description: "Whether it's a 1st birthday or a 50th jubilee, we create fun, thematic environments that get everyone celebrating.",
    icon: Cake,
    image: "https://images.unsplash.com/photo-1530103862676-de3c9a59af57?q=80&w=800&auto=format&fit=crop",
    color: "text-purple-500"
  },
  {
    title: "Corporate Galas",
    description: "Elegant evenings for awards, fundraisers, or company milestones. High-end catering and entertainment management.",
    icon: Wine,
    image: "https://images.unsplash.com/photo-1519671482538-eb626b727d0d?q=80&w=800&auto=format&fit=crop",
    color: "text-amber-500"
  },
  {
    title: "Product Launches",
    description: "Make a splash with a launch event designed to maximize brand impact and media attention.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1505373877741-e15124ca4830?q=80&w=800&auto=format&fit=crop",
    color: "text-cyan-500"
  },
  {
    title: "Private Parties",
    description: "Exclusive gatherings, anniversaries, and reunions hosted in unique venues with personalized touches.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
    color: "text-emerald-500"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">What We Do</h2>
          <h3 className="text-4xl font-serif font-bold text-secondary">Our Expertise</h3>
          <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className={`w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 ${service.color}`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
                <button className="mt-6 text-sm font-semibold text-primary flex items-center group-hover:gap-2 transition-all">
                  Learn More <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;