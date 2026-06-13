import React, { useState } from 'react';
import { FAQS } from '../data';
import { FAQItem } from '../types';
import { ChevronDown, ChevronUp, BookOpen, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIds, setOpenIds] = useState<string[]>(['f1']); // Default open first FAQ for visual aid
  const [activeFAQCategory, setActiveFAQCategory] = useState<'all' | 'admission' | 'courses' | 'timings' | 'fees' | 'portal'>('all');

  const categories = [
    { label: 'All FAQs', value: 'all' as const },
    { label: 'Admissions', value: 'admission' as const },
    { label: 'Syllabus', value: 'courses' as const },
    { label: 'Timings', value: 'timings' as const },
    { label: 'Fees info', value: 'fees' as const },
    { label: 'Digital Portal', value: 'portal' as const },
  ];

  const filteredFAQs = activeFAQCategory === 'all'
    ? FAQS
    : FAQS.filter(faq => faq.category === activeFAQCategory);

  const toggleFAQ = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-white relative overflow-hidden font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Caption */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block font-sans">
            Answers To Concerns
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-sm md:text-base leading-relaxed">
            Find immediate answers regarding local batch slots, our mental math Abacus training structures, school curriculum standards, and portal permissions.
          </p>

          {/* Categories bar */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 bg-slate-100 p-1.5 rounded-full border border-slate-200">
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setActiveFAQCategory(c.value)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFAQCategory === c.value 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-slate-600 hover:text-primary hover:bg-slate-200/50'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFAQs.map((faq: FAQItem) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <motion.div
                  layout
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden text-left ${
                    isOpen 
                      ? 'border-amber-500 bg-amber-50/10 shadow-sm' 
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {/* Accordion Trigger */}
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer select-none"
                  >
                    <div className="flex gap-3 items-center">
                      <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-amber-600' : 'text-slate-400'}`} />
                      <span className="font-display font-bold text-sm md:text-base text-primary leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-amber-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </span>
                  </button>

                  {/* Accordion Expandable Content */}
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Call to actions */}
        <div className="mt-12 bg-amber-50 border border-amber-200/50 p-6 rounded-3xl text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <p className="text-xs text-slate-700 font-sans font-semibold text-left">
            Have a highly specific query regarding board syllabus or child level diagnostics?
          </p>
          <a
            href="#contact"
            className="bg-primary hover:bg-secondary text-white text-xs font-bold py-2.5 px-5 rounded-full block whitespace-nowrap shadow transition"
          >
            Ask Counselor Directly
          </a>
        </div>

      </div>
    </section>
  );
}
