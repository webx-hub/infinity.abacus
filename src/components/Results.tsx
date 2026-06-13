import React, { useEffect, useState } from 'react';
import { TOPPERS } from '../data';
import { Award, ShieldAlert, Sparkles, TrendingUp, Trophy, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Results() {
  // Simple state counters simulating animations on load
  const [counters, setCounters] = useState({
    toppersCount: 0,
    abacusRankers: 0,
    passingRatio: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounters(prev => {
        const next = { ...prev };
        let updated = false;
        
        if (next.toppersCount < 145) {
          next.toppersCount += 5;
          updated = true;
        } else {
          next.toppersCount = 145;
        }
        
        if (next.abacusRankers < 12) {
          next.abacusRankers += 1;
          updated = true;
        } else {
          next.abacusRankers = 12;
        }

        if (next.passingRatio < 100) {
          next.passingRatio += 4;
          updated = true;
        } else {
          next.passingRatio = 100;
        }

        if (!updated) {
          clearInterval(interval);
        }
        return next;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="results" className="py-20 md:py-28 bg-primary relative overflow-hidden font-sans text-white">
      {/* Decorative grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-secondary via-primary to-primary opacity-95" />
      <div className="absolute top-0 right-20 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-20 w-[450px] h-[450px] bg-sky-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Caption */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20 shadow-sm inline-block">
            Our Hall of Fame
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-white mt-4 tracking-tight">
            Academic Toppers & Olympiad Rankers
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-300 mt-4 text-sm md:text-base leading-relaxed">
            Every year, our students break milestones in school board percentages and national abacus speed trials. Celebrate our star cohort.
          </p>
        </div>

        {/* Animated Counters Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-center max-w-5xl mx-auto">
          
          {/* Stat Item 1 */}
          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-amber-500/50 transition-all duration-300 shadow-lg">
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-4" />
            <span className="text-4xl md:text-5xl font-display font-black text-amber-400 block">
              {counters.toppersCount}+
            </span>
            <span className="text-xs uppercase text-slate-300 tracking-wider font-bold block mt-3">
              Students Scorers (90%+)
            </span>
            <p className="text-[11px] text-slate-400 mt-2 font-sans">
              Consistently achieving elite GSEB & CBSE class levels.
            </p>
          </div>

          {/* Stat Item 2 */}
          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-amber-500/50 transition-all duration-300 shadow-lg">
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-4" />
            <span className="text-4xl md:text-5xl font-display font-black text-amber-400 block">
              {counters.abacusRankers}+
            </span>
            <span className="text-xs uppercase text-slate-300 tracking-wider font-bold block mt-3">
              National Abacus Trophies
            </span>
            <p className="text-[11px] text-slate-400 mt-2 font-sans">
              State rankers and national visual mathematics giants.
            </p>
          </div>

          {/* Stat Item 3 */}
          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-amber-500/50 transition-all duration-300 shadow-lg">
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full mb-4" />
            <span className="text-4xl md:text-5xl font-display font-black text-amber-400 block">
              {counters.passingRatio}%
            </span>
            <span className="text-xs uppercase text-slate-300 tracking-wider font-bold block mt-3">
              Successful Grade Clearance
            </span>
            <p className="text-[11px] text-slate-400 mt-2 font-sans">
              Unmatched year-on-year conceptual board results.
            </p>
          </div>

        </div>

        {/* Dynamic Topper cards showcase with Quotes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {TOPPERS.map((top, index) => {
            return (
              <motion.div
                key={top.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden relative flex flex-col justify-between group hover:border-amber-500/50 transition-all shadow-lg"
              >
                {/* Gold ribbon */}
                <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 px-3 py-1.5 text-[10px] font-heading font-bold rounded-full flex items-center gap-1 shadow-lg shrink-0">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Star {top.year}</span>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  {/* Photo & school context */}
                  <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                    <img 
                      src={top.image} 
                      alt={top.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-amber-500 shadow-md shrink-0 animate-fadeIn" 
                    />
                    <div>
                      <h4 className="font-display font-black text-white text-lg">{top.name}</h4>
                      <p className="text-xs text-slate-300 font-semibold">{top.subjectOrExams}</p>
                      {top.rank && (
                        <span className="inline-block mt-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] px-1.5 py-0.5 rounded font-mono">
                          {top.rank}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Achievement score title */}
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">
                      OUTSTANDING SCORE
                    </span>
                    <h3 className="text-2xl font-black text-amber-400 font-heading mt-1">
                      {top.achievement}
                    </h3>
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="text-xs md:text-sm text-slate-250 leading-relaxed font-sans italic relative pr-2 text-slate-200">
                    &ldquo;{top.description}&rdquo;
                  </blockquote>
                </div>

                {/* Card footer */}
                <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-900 text-center">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Coached @ Infinity Modasa
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
