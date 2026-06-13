import React from 'react';
import { 
  Users, 
  BookOpen, 
  FileText, 
  UserCheck, 
  TrendingUp, 
  Calculator, 
  Activity,
  HeartHandshake
} from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Experienced Faculty',
      desc: 'Our teachers hold high academic honors and specialize in GSEB and CBSE school modules. They simplify complex theories.'
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Small Batch Sizes',
      desc: 'We limit class rosters strictly to ensure teachers can monitor every single notebooks and guide individuals directly.'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Regular Practice Tests',
      desc: 'Weekly diagnostic tests, board replicas, and chapter checkpoints keep students prepared and eliminate examination anxiety.'
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: 'Parent Progress Tracking',
      desc: 'Receive reliable notifications and view your child\'s exact attendance and performance logs inside our interactive dashboard Portal.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: 'Individual Attention',
      desc: 'Dedicated double-check slots and custom remedial coaching sessions are scheduled weekly for children solving complex subjects.'
    },
    {
      icon: <Calculator className="w-6 h-6" />,
      title: 'Abacus Skill Development',
      desc: 'Activates right and left brain hemispheres simultaneously, building exceptional speed math prowess and solid concentration.'
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: 'Performance Analysis Reports',
      desc: 'Get highly analytical reports showing subject progress indexes, helping parents target specific areas of improvement.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Caption */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block">
            Differentiators of Quality
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            Why Hundreds of Parents Trust Infinity
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-sm md:text-base leading-relaxed">
            We do not compromise on foundational education. Discover the deliberate systems we deploy to guarantee cognitive growth and academic performance in Modasa.
          </p>
        </div>

        {/* Dynamic Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, idx) => {
            // Give one card a highlighted gradient for rhythm/variety
            const isAbacus = pt.title.includes('Abacus');
            const borderColors = ['border-l-amber-500', 'border-l-primary', 'border-l-indigo-600', 'border-l-pink-500', 'border-l-cyan-500', 'border-l-emerald-500'];
            const chosenBorder = borderColors[idx % borderColors.length];

            return (
              <motion.div
                key={idx}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`rounded-2xl p-6 md:p-8 border border-slate-200 transition-all duration-300 text-left flex flex-col justify-between ${
                  isAbacus 
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xl relative overflow-hidden' 
                    : `bg-white text-slate-800 ${chosenBorder} border-l-4 shadow-sm hover:shadow-md`
                }`}
              >
                {isAbacus && (
                  <>
                    <div className="absolute top-0 right-0 p-1.5 bg-amber-500 text-blue-900 font-bold text-[8px] uppercase tracking-widest font-mono">
                      STEM SPECIALTY
                    </div>
                    {/* Decorative backglow circles matching Design HTML */}
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-800 rounded-full opacity-50 pointer-events-none"></div>
                    <div className="absolute -right-5 -bottom-5 w-20 h-20 bg-amber-500 rounded-full opacity-20 pointer-events-none"></div>
                  </>
                )}
                <div className="relative z-10">
                  <div className={`p-3 rounded-xl inline-block mb-6 shadow-sm ${
                    isAbacus ? 'bg-amber-500 text-blue-950' : 'bg-slate-50 text-slate-700 border border-slate-100'
                  }`}>
                    {pt.icon}
                  </div>
                  <h3 className={`font-display font-black text-lg md:text-xl ${isAbacus ? 'text-amber-400' : 'text-slate-900'}`}>
                    {pt.title}
                  </h3>
                  <p className={`text-xs md:text-sm mt-3 leading-relaxed ${isAbacus ? 'text-blue-100' : 'text-slate-500'}`}>
                    {pt.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-dashed border-slate-200/55 flex justify-end relative z-10">
                  <span className={`text-[10px] uppercase font-bold tracking-widest flex items-center gap-1 ${
                    isAbacus ? 'text-amber-400' : 'text-slate-400'
                  }`}>
                    Infinity System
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
