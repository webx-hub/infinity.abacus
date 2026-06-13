import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, GraduationCap, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link tracker on scroll
      const sections = ['home', 'about', 'why-choose-us', 'courses', 'results', 'portal', 'gallery', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Why Us', href: '#why-choose-us', id: 'why-choose-us' },
    { label: 'Courses', href: '#courses', id: 'courses' },
    { label: 'Results', href: '#results', id: 'results' },
    { label: 'Portal', href: '#portal', id: 'portal' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'FAQs', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-200' 
          : 'bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100'
      }`}
      id="main-navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Brand Logo design */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-md shadow-blue-900/10 transition-transform hover:scale-105">
              <span className="text-amber-400 font-bold text-xl italic font-heading">∞</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-display font-black tracking-tight leading-none text-primary">
                INFINITY
              </h1>
              <p className="text-[9px] tracking-widest text-slate-500 font-bold uppercase block mt-0.5">
                Coaching & Abacus
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`text-sm font-semibold tracking-wide transition-all py-2 border-b-2 hover:border-gold hover:text-primary ${
                      activeSection === link.id
                        ? 'text-primary border-gold font-bold'
                        : 'border-transparent text-slate-600 hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="h-5 w-px bg-slate-300/40" />

            <div className="flex items-center gap-4 animate-fadeIn">
              {/* Phone quick call */}
              <a 
                href="tel:+919409415514" 
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-primary transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold shrink-0 animate-pulse" />
                <span>+91 94094 15514</span>
              </a>

              {/* Inquiry Trigger */}
              <button
                onClick={onOpenInquiry}
                className="px-6 py-2 text-sm font-bold bg-primary text-white rounded-full shadow-lg shadow-blue-200/60 hover:bg-secondary hover:shadow-blue-300/60 transition-all transform hover:-translate-y-0.5 duration-200"
                id="nav-btn-inquiry"
              >
                Enroll Now
              </button>
            </div>
          </nav>

          {/* Mobile menu and core indicators */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={onOpenInquiry}
              className="px-4 py-2 text-[11px] font-bold bg-primary text-white rounded-full shadow-md shadow-blue-200/50 hover:bg-secondary transition-all"
            >
              Enroll Now
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full border border-slate-200 text-primary hover:bg-slate-50 transition-colors"
              aria-label="Toggle navigation menu"
              id="nav-menu-toggle-btn"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl py-4 px-6 z-50 animate-fadeIn">
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`w-full text-left text-sm py-2 px-3 rounded-lg font-bold transition ${
                    activeSection === link.id
                      ? 'bg-gold/10 text-gold-dark'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          
          <div className="h-px bg-slate-100 my-4" />

          <div className="space-y-3">
            <a 
              href="tel:+919409415514" 
              className="flex items-center justify-center gap-2 py-2 text-slate-800 text-sm font-bold bg-slate-50 border border-slate-200 rounded-lg"
            >
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>Call +91 94094 15514</span>
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenInquiry();
              }}
              className="w-full bg-primary text-white font-bold text-sm py-3 rounded-full shadow-lg shadow-blue-200/50 flex items-center justify-center gap-1 hover:bg-secondary transition-all"
            >
              <span>Get Admission Info</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
