import React from 'react';
import { Play, ArrowRight, ShieldCheck, Award, Calculator, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenInquiry: () => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-screen bg-primary pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden flex items-center font-sans"
    >
      {/* Premium Backdrop overlays and gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-primary to-primary opacity-90" />
      
      {/* Decorative grid or light streaks */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:30px_30px]" />
      
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent-blue/15 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Educational context introduction */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            
            {/* Super tag */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200 shadow-sm"
              id="hero-badge"
            >
              <Award className="w-4 h-4 text-gold shrink-0" />
              <span>Leading Coaching & Abacus Academy in Modasa</span>
            </motion.div>
 
             {/* Title heading */}
             <div className="space-y-3">
               <motion.h2
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.6, delay: 0.1 }}
                 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight"
                 id="hero-title"
               >
                 Building Academic <br />
                 <span className="text-amber-500 underline underline-offset-8 decoration-2">
                   Excellence
                 </span>{' '}
                 & Future <span className="text-indigo-200">Success.</span>
               </motion.h2>
 
               <motion.p
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.6, delay: 0.2 }}
                 className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-sans"
                 id="hero-subtitle"
               >
                 Infinity Coaching and Abacus in Modasa, Gujarat, is dedicated to nurturing young minds. We combine systematic school board tuitions, rigorous competitive preps, and specialized mental arithmetic training for holistic cognitive growth.
               </motion.p>
             </div>
 
             {/* Star markers */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="flex flex-wrap gap-y-2 gap-x-4 text-xs font-semibold text-slate-200"
             >
               <span className="flex items-center gap-1.5">
                 <ShieldCheck className="w-4 h-4 text-amber-400" /> Experienced Faculty Support
               </span>
               <span className="flex items-center gap-1.5">
                 <ShieldCheck className="w-4 h-4 text-amber-400" /> Small Batch Sizes (Individual Focus)
               </span>
               <span className="flex items-center gap-1.5">
                 <ShieldCheck className="w-4 h-4 text-amber-400" /> Regular Parents Reporting
               </span>
             </motion.div>
 
             {/* CTAs */}
             <motion.div
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5, delay: 0.3 }}
               className="flex flex-wrap items-center gap-4 pt-2"
             >
               <button
                 onClick={onOpenInquiry}
                 className="px-8 py-3.5 text-sm md:text-base font-bold bg-white text-primary rounded-full shadow-lg shadow-white/10 hover:bg-amber-50 transition-all transform hover:-translate-y-0.5 duration-200 flex items-center gap-2"
                 id="hero-enroll-btn"
               >
                 Enroll Your Child Now
                 <ArrowRight className="w-4 h-4" />
               </button>
               
               <a
                 href="#contact"
                 className="px-6 py-3.5 text-sm md:text-base font-bold border-2 border-white/30 text-white rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
               >
                 Contact Us
               </a>
             </motion.div>

          </div>

          {/* Right Side: Bento success statistics grid representing active children */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-sm lg:max-w-none"
            >
              {/* Main premium showcase container */}
              <div className="relative z-10 bg-gradient-to-b from-secondary/80 to-primary/95 border border-slate-700/50 backdrop-blur rounded-2xl p-6 shadow-2xl space-y-6">
                
                {/* Active Students Circle Graphic representation */}
                <div className="flex justify-between items-center bg-primary/40 p-4 rounded-xl border border-slate-700/30">
                  <div className="flex -space-x-3 overflow-hidden">
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-primary" src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=150" alt="Student" />
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-primary" src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=150" alt="Student" />
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-primary" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150" alt="Student" />
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-slate-400 font-semibold">Join Successful Cohort</span>
                    <span className="text-gold font-bold text-sm block">1200+ Active alumni</span>
                  </div>
                </div>

                {/* Main graphic highlight card: Abacus & Science core */}
                <div className="bg-gradient-to-tr from-gold/10 via-primary/30 to-accent-blue/10 rounded-xl p-5 border border-gold/20 flex gap-4 items-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-1 bg-gold text-primary rounded-bl text-[8px] font-bold uppercase tracking-widest font-mono">
                    GRAND CHAMPIONS
                  </div>
                  <div className="bg-gold p-3 rounded-lg text-primary shadow-lg">
                    <Calculator className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-white font-display font-extrabold text-sm md:text-base">Abacus Speed Drills</h4>
                    <p className="text-xs text-slate-300 mt-1">Calculating 5x faster than digital tools through our Visual Brain Mapping method.</p>
                  </div>
                </div>

                {/* Score highlights */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Stat 1 */}
                  <div className="bg-primary/50 p-4 rounded-xl border border-slate-800 text-left">
                    <span className="text-gold font-heading font-extrabold text-2xl md:text-3xl block">98.6%</span>
                    <span className="text-[10px] uppercase text-slate-400 tracking-wider font-bold block mt-1">Board Exam High</span>
                  </div>

                  {/* Stat 2 */}
                  <div className="bg-primary/50 p-4 rounded-xl border border-slate-800 text-left">
                    <span className="text-accent-blue font-heading font-extrabold text-2xl md:text-3xl block">Rank #3</span>
                    <span className="text-[10px] uppercase text-slate-400 tracking-wider font-bold block mt-1">National Abacus</span>
                  </div>

                </div>

                {/* Google review micro banner */}
                <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-1">
                    <span className="text-white text-sm font-bold font-mono">4.9 / 5</span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 font-sans">
                    Based on 145+ Genuine Google Reviews
                  </p>
                </div>

              </div>

              {/* Backglow decorative shadow */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold to-accent-blue rounded-2xl filter blur-xl opacity-30 transform translate-x-2 translate-y-2 -z-10" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
