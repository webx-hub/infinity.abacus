import React from 'react';
import { Check, Target, Landmark, Award, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      icon: <BookOpen className="w-6 h-6 text-amber-600" />,
      title: 'Structured Core Curriculum',
      description: 'Our curriculum aligns precisely with GSEB/CBSE guidelines, supporting basic school goals while nurturing high-tier logical patterns.'
    },
    {
      icon: <Landmark className="w-6 h-6 text-indigo-600" />,
      title: 'Interactive Learning Facility',
      description: 'Spacious, well-illuminated and modern classroom networks equipped with visual aid screens to enhance concept understanding.'
    },
    {
      icon: <Target className="w-6 h-6 text-pink-600" />,
      title: 'Individual Student Tracking',
      description: 'We do not believe in uniform pacing. Each student receives individual problem-solving reviews and mock tracking lists.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual representation of teaching, milestone badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Main Illustration Styled Card */}
              <div className="bg-gradient-to-tr from-primary to-secondary rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden border border-slate-800">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-2xl" />
                
                <span className="text-gold font-bold text-xs uppercase tracking-widest block font-heading">
                  MODASA HEADQUARTERS
                </span>
                
                <h3 className="text-2xl md:text-3xl font-display font-extrabold mt-2 text-gold-light leading-snug">
                  Infinity Institute of Lifelong Logic
                </h3>
                
                <p className="text-sm text-slate-300 mt-4 leading-relaxed font-sans">
                  Located behind HDFC Bank in the premium ITI Area of Modasa, Gujarat, our facility serves as a robust center for high school board excellence and junior brain gymnastics.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex gap-3 items-start bg-primary/40 p-3 rounded-lg border border-slate-700/30">
                    <span className="font-heading font-extrabold text-3xl text-gold">8+</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">Levels of Abacus Expertise</h4>
                      <p className="text-xs text-slate-400">Comprehensive mental math syllabus.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 items-start bg-primary/40 p-3 rounded-lg border border-slate-700/30">
                    <span className="font-heading font-extrabold text-3xl text-gold">150+</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">Weekly Practice Exams</h4>
                      <p className="text-xs text-slate-400">Regular evaluation and diagnostics.</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 text-white/5 font-heading text-8xl font-black select-none pointer-events-none">
                  ∞
                </div>
              </div>

              {/* Secondary floating badge */}
              <div className="absolute -bottom-6 -right-6 md:right-4 bg-gradient-to-r from-gold to-gold-dark text-primary p-4 rounded-xl shadow-xl border border-gold-light font-display font-black text-center shrink-0">
                <span className="block text-xs uppercase tracking-wider font-extrabold text-primary/70">ESTABLISHED</span>
                <span className="text-xl md:text-2xl font-black">Modasa Hub</span>
              </div>

            </div>
          </div>

          {/* Right Column: Educational core information */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            
            <div className="space-y-3">
              <span className="text-gold uppercase tracking-widest font-heading font-extrabold text-xs block">
                ABOUT COGNITIVE ACADEMY
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-primary tracking-tight">
                Pioneering Quality Coaching & Brain Activation
              </h2>
              <div className="h-1.5 w-20 bg-gold rounded-full mt-2" />
            </div>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed font-sans">
              At <strong>Infinity Coaching and Abacus</strong>, we believe every child is born with boundless cognitive capacity. Our mission is to anchor this potential to structured academic excellence. Through specialized tuition pathways for high school grades and world-class Abacus mental arithmetic modules, our classes systematically cultivate logic, confidence, speed, and concentration.
            </p>

            <div className="space-y-6 pt-2">
              {values.map((val, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 shrink-0 shadow-sm">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-primary">{val.title}</h4>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{val.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Core Quote badge */}
            <div className="bg-slate-100 border-l-4 border-amber-500 p-6 rounded-r-2xl text-xs md:text-sm text-slate-800 italic font-sans shadow-sm">
              &ldquo;Educational quality isn&apos;t simply about getting high percentages. It is about restructuring how students think, analyze complex problems, and craft precise solutions.&rdquo;
              <span className="block mt-2 font-bold text-amber-700 not-italic">— Shradhabehn Patel, Founder & Principal</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
