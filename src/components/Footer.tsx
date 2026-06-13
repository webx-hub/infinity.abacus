import React from 'react';
import { Mail, Phone, MapPin, Facebook, Youtube, Instagram, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-slate-300 font-sans border-t border-slate-800">
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          
          {/* Col 1: Brand description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleScrollTop}>
              <div className="bg-amber-500 text-slate-950 p-2.5 rounded-xl font-black font-heading text-xl shadow-lg">
                ∞
              </div>
              <div>
                <h3 className="text-white font-display font-black text-base tracking-tight leading-tight">
                  Infinity Coaching & Abacus
                </h3>
                <span className="text-[9px] uppercase tracking-wider text-amber-500 font-bold block mt-0.5">
                  Modasa center
                </span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-3">
              One of the most trusted and leading cognitive educational academies in Modasa, Gujarat. Building excellence from school grounds up to national abacus stages since 2018.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Facebook account link"
                className="bg-white/5 hover:bg-amber-500/10 hover:text-amber-400 p-2 rounded-lg transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Instagram account link"
                className="bg-white/5 hover:bg-amber-500/10 hover:text-amber-400 p-2 rounded-lg transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Youtube account link"
                className="bg-white/5 hover:bg-amber-500/10 hover:text-amber-400 p-2 rounded-lg transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-heading font-black uppercase tracking-wider border-l-2 border-amber-500 pl-2">
              Institute Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-amber-450 transition-all">About Institute</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-amber-450 transition-all">Why Families Choose Us</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-450 transition-all">Courses Curriculum</a>
              </li>
              <li>
                <a href="#results" className="hover:text-amber-450 transition-all font-bold text-slate-250">Our Board Results</a>
              </li>
              <li>
                <a href="#portal" className="hover:text-amber-450 transition-all font-bold text-amber-550">Parent & Student Portal</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-450 transition-all">Photo Gallery</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-amber-450 transition-all">Common FAQs</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Courses */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-heading font-black uppercase tracking-wider border-l-2 border-amber-500 pl-2">
              Syllabus Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#courses" className="hover:text-amber-450 transition-all">School Board Tuitions (Class 5-10)</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-450 transition-all">Abacus Mental Speed Math</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-450 transition-all">Olympiad Talents Preparation</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-450 transition-all">Mathematics Excellence Vedic Program</a>
              </li>
              <li>
                <a href="#courses" className="hover:text-amber-450 transition-all">Applied Science Foundation Batches</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Coordinates */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-heading font-black uppercase tracking-wider border-l-2 border-amber-500 pl-2">
              Official Coordinates
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  2nd Floor, Balaji Complex,<br />
                  Malpur Road, Behind HDFC Bank,<br />
                  ITI Area, Modasa, Gujarat 383315
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href="tel:+919409415514" className="hover:text-amber-450 text-white font-bold transition-all">
                  +91 94094 15514
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="hover:text-amber-450 transition-all">info@infinitymodasa.org</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary-dark border-t border-slate-800 py-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-4 font-sans">
        <p>
          Copyright © {new Date().getFullYear()} Infinity Coaching and Abacus. All academic rights reserved.
        </p>

        {/* Scroll Up Button */}
        <button
          onClick={handleScrollTop}
          className="bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-400 p-2 px-3 rounded-full transition-all flex items-center gap-1 cursor-pointer"
          aria-label="Scroll back to top of page"
        >
          <span className="text-[10px] uppercase font-bold tracking-widest pl-1 font-heading">
            To top
          </span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

    </footer>
  );
}
