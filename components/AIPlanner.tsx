import React, { useState } from 'react';
import { Sparkles, Loader2, Wand2 } from 'lucide-react';
import { generateEventPlan } from '../services/geminiService';

const AIPlanner: React.FC = () => {
  const [eventType, setEventType] = useState('');
  const [guests, setGuests] = useState('');
  const [vibe, setVibe] = useState('');
  const [details, setDetails] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setPlan(null);

    try {
      const result = await generateEventPlan(eventType, guests, vibe, details);
      setPlan(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="planner" className="py-24 bg-gradient-to-b from-white to-gray-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-bold uppercase">Beta Feature</span>
            </div>
          <h2 className="text-4xl font-serif font-bold text-secondary mb-4">Lumina AI Event Architect</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Not sure where to start? Describe your dream event, and our AI will generate a comprehensive concept, itinerary, and style guide instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 h-fit">
            <h3 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                <Wand2 className="text-primary" />
                Tell us about your event
            </h3>
            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
                <select 
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white"
                  required
                >
                  <option value="">Select Type...</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday Party">Birthday Party</option>
                  <option value="Business Seminar">Business Seminar</option>
                  <option value="Product Launch">Product Launch</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Guest Count</label>
                    <input 
                    type="number" 
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="e.g. 150"
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vibe / Theme</label>
                    <input 
                    type="text" 
                    value={vibe}
                    onChange={(e) => setVibe(e.target.value)}
                    placeholder="e.g. Rustic, Cyberpunk, Formal"
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                    required
                    />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea 
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Specific dietary needs, location preference, colors..."
                  className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none h-32 resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-secondary hover:bg-gray-900 text-white py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" /> Generating Plan...
                  </>
                ) : (
                  'Generate Event Concept'
                )}
              </button>
            </form>
          </div>

          {/* Result Display */}
          <div className={`bg-slate-50 p-8 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col min-h-[500px] ${plan ? 'justify-start' : 'justify-center items-center'}`}>
            {plan ? (
              <div className="prose prose-amber max-w-none">
                 {/* Simple rendering of markdown-like text from AI */}
                 <div className="whitespace-pre-wrap leading-relaxed text-gray-800 font-sans">
                    {plan.split('\n').map((line, i) => {
                        // Basic styling for headers based on patterns usually returned by AI
                        if (line.startsWith('#') || line.startsWith('**Title')) {
                            return <h3 key={i} className="text-2xl font-serif font-bold text-primary mb-4 mt-2">{line.replace(/[#*]/g, '')}</h3>;
                        }
                        if (line.startsWith('-')) {
                            return <li key={i} className="ml-4 mb-1">{line.substring(1)}</li>;
                        }
                        if (line.trim() === '') {
                            return <br key={i} />;
                        }
                        return <p key={i} className="mb-2">{line}</p>;
                    })}
                 </div>
              </div>
            ) : (
              <div className="text-center text-gray-400">
                <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-medium">Your custom event plan will appear here.</p>
                <p className="text-sm mt-2">Try asking for a "Dinosaurs in Space" birthday party!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIPlanner;