import React, { useState } from 'react';
import { COURSES } from '../data';
import { Course } from '../types';
import { 
  CheckCircle, 
  MapPin, 
  Clock, 
  Users, 
  Award, 
  Sparkles, 
  ArrowRight,
  Calculator,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CoursesProps {
  onOpenInquiry: () => void;
}

export default function Courses({ onOpenInquiry }: CoursesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'tuition' | 'abacus' | 'competitive' | 'foundation'>('all');

  const tabs = [
    { label: 'All Programs', filter: 'all' as const },
    { label: 'School Tuitions', filter: 'tuition' as const },
    { label: 'Abacus Genius', filter: 'abacus' as const },
    { label: 'Olympiad & Competitive', filter: 'competitive' as const },
    { label: 'Pre-Foundation', filter: 'foundation' as const },
  ];

  const filteredCourses = activeTab === 'all' 
    ? COURSES 
    : COURSES.filter(c => c.category === activeTab);

  return (
    <section id="courses" className="py-20 md:py-28 bg-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block">
            Infinity Curriculum
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            Our Premium Educational Offerings
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-sm md:text-base leading-relaxed">
            Explore meticulously designed structures tailored to unlock analytical potential and boost scores under Gujarat Board and CBSE guidelines.
          </p>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-4xl mx-auto bg-slate-100 p-1.5 rounded-full border border-slate-200">
            {tabs.map((tab) => (
              <button
                key={tab.filter}
                onClick={() => setActiveTab(tab.filter)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold transition-all ${
                  activeTab === tab.filter 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-slate-600 hover:text-primary hover:bg-slate-200/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Display Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course: Course) => (
              <motion.div
                layout
                key={course.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden text-left hover:border-amber-500"
              >
                {/* Header background band depends on category */}
                <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white relative">
                  <div className="absolute top-4 right-4 bg-white/10 p-1.5 rounded-full">
                    {course.category === 'abacus' ? (
                      <Calculator className="w-5 h-5 text-amber-400" />
                    ) : (
                      <GraduationCap className="w-5 h-5 text-amber-400" />
                    )}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 text-shadow-sm">
                    {course.category === 'abacus' && 'Mental Skill'}
                    {course.category === 'tuition' && 'School Board Special'}
                    {course.category === 'competitive' && 'Olympiad prep'}
                    {course.category === 'foundation' && 'Olympiad & STEM'}
                  </span>
                  <h3 className="text-lg md:text-xl font-display font-black text-white mt-1.5 leading-snug">
                    {course.title}
                  </h3>
                </div>

                {/* Sub Body elements */}
                <div className="p-6 space-y-4 flex-1">
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed min-h-[50px]">
                    {course.description}
                  </p>

                  {/* Metadata labels */}
                  <div className="flex gap-4 p-2 bg-slate-50 rounded-lg border border-slate-200/80 text-[11px] text-slate-500 justify-around">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{course.ageGroup || 'Classes 5-10'}</span>
                    </div>
                    <div className="h-4 w-px bg-slate-200" />
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{course.duration || 'Flexible Slots'}</span>
                    </div>
                  </div>

                  {/* Syllabus / Key highlights */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Key Highlights:
                    </h4>
                    <ul className="space-y-2">
                      {course.keyPoints.map((pt, i) => (
                        <li key={i} className="flex gap-2 items-start text-xs text-slate-600">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Admissions Open
                  </span>
                  <button
                    onClick={onOpenInquiry}
                    className="px-5 py-2 text-xs font-bold bg-primary text-white rounded-full shadow-md shadow-blue-200 hover:bg-secondary hover:shadow-lg transition-all flex items-center gap-1 mt-auto"
                  >
                    <span>Inquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Scholarship Initiative notification baner */}
        <div className="mt-16 bg-blue-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden border border-blue-950">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-800 rounded-full opacity-50 pointer-events-none"></div>
          <div className="absolute -right-5 -bottom-5 w-20 h-20 bg-amber-500 rounded-full opacity-25 pointer-events-none"></div>
          
          <div className="text-left space-y-2 relative z-10">
            <span className="bg-amber-500 text-blue-950 font-bold text-[9px] px-2 py-0.5 rounded-full uppercase font-mono tracking-wider">
              Scholarship Alert
            </span>
            <h3 className="text-xl md:text-2xl font-display font-black text-white">
              Infinity Stars Merit Initiative
            </h3>
            <p className="text-xs md:text-sm text-blue-100 max-w-2xl leading-relaxed">
              Outstanding performers in the Diagnostic Entry Exam or GSEB/CBSE class level school boards qualify for significant tuition fee waivers of up to 50%. Take our free entry analysis.
            </p>
          </div>

          <button
            onClick={onOpenInquiry}
            className="px-6 py-3.5 text-sm font-bold bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-full shadow-lg shadow-amber-50 w-full md:w-auto text-center justify-center transition-all flex items-center gap-2 relative z-10"
          >
            Schedule Assessment
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
