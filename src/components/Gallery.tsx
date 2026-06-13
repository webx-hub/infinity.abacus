import React, { useState } from 'react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';
import { Camera, ZoomIn, X, ChevronRight, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'classroom' | 'abacus' | 'achievements' | 'seminars'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const filters = [
    { label: 'All Media', value: 'all' as const },
    { label: 'Classrooms', value: 'classroom' as const },
    { label: 'Abacus Hub', value: 'abacus' as const },
    { label: 'Achievements', value: 'achievements' as const },
    { label: 'Seminars/Events', value: 'seminars' as const }
  ];

  const filteredItems = activeFilter === 'all' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Caption */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block">
            Visual Memories
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            Life At Infinity Coaching & Abacus
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-sm md:text-base leading-relaxed">
            Take a visual tour of our spacious ITI Area classrooms, interactive abacus drills, seminars, and championship celebrations in Modasa.
          </p>

          {/* Filtering buttons */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-3xl mx-auto bg-slate-100 p-1.5 rounded-full border border-slate-200">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeFilter === f.value 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-slate-600 hover:text-primary hover:bg-slate-200/50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedPhoto(item)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all relative hover:border-amber-500"
              >
                {/* Photo frame wrapper */}
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-200">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {/* Zoom Overlay */}
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                    <div className="bg-amber-500 p-3 rounded-full text-slate-950 shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Subtitle labels */}
                <div className="p-5 text-left bg-white">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-amber-600 font-heading">
                    {item.category === 'classroom' && 'Interactive class session'}
                    {item.category === 'abacus' && 'Mental arithmetic drills'}
                    {item.category === 'achievements' && 'Championship award Ceremony'}
                    {item.category === 'seminars' && 'Interactive Student Seminar'}
                  </span>
                  <h3 className="font-display font-black text-slate-800 text-sm mt-1 group-hover:text-amber-600 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Lightbox Popup */}
        <AnimatePresence>
          {selectedPhoto && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPhoto(null)}
                className="absolute inset-0 bg-slate-955/90 backdrop-blur-sm"
              />

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden relative z-10 shadow-2xl border border-slate-200"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 bg-primary text-white hover:bg-amber-500 hover:text-slate-950 p-2.5 rounded-full transition shadow-lg z-20 cursor-pointer"
                  aria-label="Close image showcase"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Main image */}
                <div className="bg-slate-100 aspect-[16/10] overflow-hidden relative max-h-[60vh]">
                  <img 
                    src={selectedPhoto.image} 
                    alt={selectedPhoto.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>

                {/* Detail sheet */}
                <div className="p-6 text-left space-y-2">
                  <span className="bg-amber-50 text-amber-800 border border-amber-100 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-heading inline-block shadow-sm">
                    {selectedPhoto.category.toUpperCase()} • Infinity Modasa
                  </span>
                  <h4 className="text-xl font-display font-black text-slate-900">
                    {selectedPhoto.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Documented live at our state-of-the-art center during normal functioning sessions. All facilities feature top sanitization standards and specialized mentors.
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
