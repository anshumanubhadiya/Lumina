import React from 'react';

const teamMembers = [
  {
    name: "Elena Rossi",
    role: "Lead Wedding Planner",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&fit=crop",
    desc: "Specializes in luxury destination weddings and floral design."
  },
  {
    name: "Marcus Chen",
    role: "Corporate Event Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&fit=crop",
    desc: "Expert in large-scale seminars and technical logistics."
  },
  {
    name: "Sarah Jenks",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&fit=crop",
    desc: "Brings artistic vision to birthday bashes and themed galas."
  }
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Intro Section */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gray-100 rounded-full -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1522673607200-1645062cd495?q=80&w=1000&auto=format&fit=crop" 
              alt="Event Planning Team" 
              className="rounded-lg shadow-2xl w-full z-10 relative"
            />
            <div className="absolute bottom-10 right-[-20px] bg-white p-6 rounded-lg shadow-xl max-w-xs hidden lg:block">
                <p className="text-4xl font-serif font-bold text-primary mb-2">10+</p>
                <p className="text-gray-600 text-sm font-medium">Years creating memories and executing flawless events.</p>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Who We Are</h2>
            <h3 className="text-4xl font-serif font-bold text-secondary mb-6">Architects of Experience</h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              Lumina Events began with a simple idea: that every celebration deserves to be a masterpiece. 
              What started as a small boutique agency for couples has grown into a full-service 
              powerhouse managing international business seminars and luxury weddings.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our philosophy is rooted in "precision meets passion." Whether we are organizing a 
              rigorous corporate schedule or a whimsical garden party, we bring the same level of 
              dedication to the logistics as we do to the aesthetics.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-bold text-secondary text-lg">Creative Design</h4>
                <p className="text-sm text-gray-500 mt-1">Unique concepts for every client.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-bold text-secondary text-lg">Precise Logistics</h4>
                <p className="text-sm text-gray-500 mt-1">Seamless execution, every time.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="border-t border-gray-100 pt-16">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-serif font-bold text-secondary mb-4">Meet Our Planners</h3>
            <p className="text-gray-500 max-w-2xl mx-auto">The creative minds dedicated to making your event spectacular.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold text-secondary">{member.name}</h4>
                  <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm italic">"{member.desc}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;