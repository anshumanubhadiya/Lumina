import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  "https://images.unsplash.com/photo-1519225468359-29e8431c5933?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1464366400600-7168b8af0bc3?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?q=80&w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1556125574-d7f27ec36a06?q=80&w=800&h=600&fit=crop",
];

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-secondary overflow-hidden relative">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-white text-3xl md:text-4xl font-serif font-bold mb-4">Captured Moments</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A glimpse into the magical atmospheres we've created. Click any photo to view it in full detail.
        </p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full">
        <div className="flex w-full animate-scroll hover:[animation-play-state:paused]">
          {/* First Set of Images */}
          <div className="flex gap-4 min-w-full justify-around px-2">
            {galleryImages.map((src, index) => (
              <div 
                key={`gal-1-${index}`} 
                className="relative w-[300px] h-[200px] md:w-[400px] md:h-[300px] flex-shrink-0 rounded-lg overflow-hidden group cursor-pointer border-4 border-white/10"
                onClick={() => setSelectedImage(src)}
              >
                <img 
                  src={src} 
                  alt="Event Gallery" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 justify-between">
                   <span className="text-white font-serif text-lg">View</span>
                   <ZoomIn className="text-white w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
          
          {/* Duplicate Set for Seamless Loop */}
          <div className="flex gap-4 min-w-full justify-around px-2">
            {galleryImages.map((src, index) => (
              <div 
                key={`gal-2-${index}`} 
                 className="relative w-[300px] h-[200px] md:w-[400px] md:h-[300px] flex-shrink-0 rounded-lg overflow-hidden group cursor-pointer border-4 border-white/10"
                 onClick={() => setSelectedImage(src)}
              >
                <img 
                  src={src} 
                  alt="Event Gallery" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-100"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 justify-between">
                   <span className="text-white font-serif text-lg">View</span>
                   <ZoomIn className="text-white w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedImage(null)}>
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 hover:bg-white/10 rounded-full transition-all"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center">
            <img 
              src={selectedImage} 
              alt="Enlarged Event" 
              className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl border border-white/10" 
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;