/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Courses from './components/Courses';
import Results from './components/Results';
import Portal from './components/Portal';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InquiryForm from './components/InquiryForm';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Loader from './components/Loader';

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Prevent background scrolling on mobile & desktop when site is loading
  useEffect(() => {
    if (isLoading) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isLoading]);

  const handleOpenInquiry = () => {
    setIsInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setIsInquiryOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-x-hidden antialiased">
      {/* Premium Loading Screen Overlay */}
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {/* Sticky Header Navigation */}
      <Navbar onOpenInquiry={handleOpenInquiry} />

      {/* Hero presentation block */}
      <Hero onOpenInquiry={handleOpenInquiry} />

      {/* Informative credentials section */}
      <About />

      {/* Educational value propositions */}
      <WhyChooseUs />

      {/* Interactive, filterable course catalog */}
      <Courses onOpenInquiry={handleOpenInquiry} />

      {/* Hall of Fame statistics & scores */}
      <Results />

      {/* Simulated interactive IMS administration Portal (Student - Parent - Faculty) */}
      <Portal />

      {/* Zoomable photo memories gallery page */}
      <Gallery />

      {/* Parent reviews & Google Rating card overlay */}
      <Testimonials />

      {/* Search/Query assistance Accordion block */}
      <FAQ />

      {/* Campus coordinates & Google Maps embed section */}
      <Contact />

      {/* Professional Footer */}
      <Footer />

      {/* Micro Interactive Floating helpers */}
      <FloatingWhatsApp />
      
      {/* Modal popup admission Lead generation structure */}
      <InquiryForm isOpen={isInquiryOpen} onClose={handleCloseInquiry} />
    </div>
  );
}

