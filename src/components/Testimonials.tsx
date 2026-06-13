import React from 'react';
import { REVIEWS } from '../data';
import { Star, Quote, MessageCircleCode, CheckCircle, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block">
            Parent & Student Reviews
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            What the Modasa Community Says
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-sm md:text-base leading-relaxed">
            We hold ourselves to a 4.9-star benchmark. Discover sincere feedback from families whose children scaled higher levels of mathematics and boards.
          </p>
        </div>

        {/* Google Reviews Stellar Showcase Badge */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 text-white rounded-3xl p-6 md:p-8 max-w-4xl mx-auto mb-16 border border-blue-950 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Decorative backglow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-xl" />
          
          <div className="flex items-center gap-4 text-left relative z-10">
            <div className="bg-amber-500 text-slate-950 rounded-2xl p-3 shadow-lg font-heading font-black text-2xl flex items-center justify-center w-12 h-12">
              G
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-amber-400">
                <Star className="w-5 h-5 fill-current animate-pulse" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <span className="text-white text-sm font-bold ml-1">4.9 / 5</span>
              </div>
              <h3 className="text-lg font-display font-black mt-1 text-white">
                Verified Google Business Reviews
              </h3>
              <p className="text-xs text-blue-200">
                Infinity Coaching and Abacus, Modasa, Gujarat Center.
              </p>
            </div>
          </div>

          <div className="text-center md:text-right font-mono bg-slate-950/40 border border-slate-800/60 px-6 py-3 rounded-2xl relative z-10 shrink-0">
            <span className="block text-amber-400 text-2xl font-black">145+</span>
            <span className="text-[9px] uppercase tracking-wider text-slate-300 font-sans font-bold">Verified Feedbacks</span>
          </div>
        </div>

        {/* Testimonials Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <motion.div
              key={rev.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all relative text-left flex flex-col justify-between"
            >
              <div>
                {/* Five Star header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-amber-500/10 shrink-0" />
                </div>

                {/* Review Text */}
                <p className="text-slate-600 text-xs md:text-sm mt-5 leading-relaxed italic font-sans">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Reviewer Profile */}
              <div className="flex items-center gap-4 mt-8 border-t border-slate-100 pt-4 relative">
                <div className="w-10 h-10 bg-amber-50 rounded-full text-amber-800 font-display font-black flex items-center justify-center text-sm shadow-inner shrink-0 border border-amber-200/50">
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="font-display font-black text-sm text-slate-900">
                    {rev.name}
                  </h4>
                  <div className="flex gap-1.5 items-center mt-0.5 text-[10px] text-gray-500 font-semibold">
                    <span className="text-amber-600 font-bold uppercase tracking-wider">
                      {rev.role}
                    </span>
                    <span>•</span>
                    <span>{rev.date}</span>
                  </div>
                </div>
              </div>

              {/* Verified Badge */}
              <span className="absolute bottom-4 right-4 text-[9px] text-emerald-700 font-sans font-bold uppercase tracking-wider flex items-center gap-1 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full shadow-sm">
                <CheckCircle className="w-3 h-3 text-emerald-500" /> Verified
              </span>
            </motion.div>
          ))}
        </div>

        {/* Extra local references showcase */}
        <div className="mt-12 text-center text-xs text-gray-400 font-sans max-w-lg mx-auto">
          We pride ourselves on 100% non-fabricated reviews, matching the exact expectations of parents residing in Modasa center, ITI Area, and surrounding villages.
        </div>

      </div>
    </section>
  );
}
