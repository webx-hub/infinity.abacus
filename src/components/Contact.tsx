import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Kindly fill in both Name and Mobile Number to submit.');
      return;
    }
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#fafbfc] relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Caption */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm inline-block font-sans">
            Connect With Us
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mt-4 tracking-tight">
            Visit Our Modasa Campus
          </h2>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-sm md:text-base leading-relaxed">
            Have a question, or wish to schedule a parent tour? Drop us a prompt query or follow the interactive map details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Coordinates & custom office form */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-black text-slate-900">
                Infinity Coaching & Abacus
              </h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                Our main coaching center in Modasa features air-conditioned halls, continuous power backups, sanitization stations, and separate workspaces for our subject mentors.
              </p>
            </div>

            {/* Core Info list */}
            <div className="space-y-4">
              
              {/* Address card */}
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="bg-amber-50 p-3 rounded-xl text-amber-700 shrink-0 border border-amber-100 shadow-xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Physical Coordinates</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    2nd Floor, Balaji Complex,<br />
                    Malpur Road, Behind HDFC Bank,<br />
                    ITI Area, Modasa, Gujarat 383315
                  </p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="bg-amber-50 p-3 rounded-xl text-amber-700 shrink-0 border border-amber-100 shadow-xs">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Admissions Helpline</h4>
                  <a href="tel:+919409415514" className="text-xs text-amber-700 font-bold block mt-1 hover:underline">
                    +91 94094 15514
                  </a>
                  <p className="text-[10px] text-slate-400 mt-0.5">Office hours: 9:00 AM - 8:30 PM (Mon-Sat)</p>
                </div>
              </div>

              {/* Working hours */}
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="bg-amber-50 p-3 rounded-xl text-amber-700 shrink-0 border border-amber-100 shadow-xs">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Class batch timings</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Monday to Saturday: 3:30 PM – 8:30 PM<br />
                    Sunday special: 9:00 AM – 1:00 PM (Tests only)
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Contact Form Mini */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg">
              <h4 className="font-display font-black text-sm text-slate-900 mb-3">
                Drop us a speedy message:
              </h4>
              
              {success ? (
                <div className="text-center py-6 text-green-600 space-y-2">
                  <CheckCircle className="w-8 h-8 mx-auto text-green-500 animate-pulse" />
                  <p className="text-xs font-bold font-sans">Message Registered Successfully!</p>
                  <p className="text-[10px] text-gray-500 font-sans">We will call you back within 2-3 school hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormByField('name', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl text-xs px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Your Phone Number"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormByField('phone', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl text-xs px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Your specific questions..."
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormByField('message', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl text-xs px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-secondary text-white text-xs font-bold py-3 px-4 rounded-full flex items-center justify-center gap-1.5 transition-all shadow-md shadow-blue-100"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Quick Notice
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Right Column: Google map embed frame */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 shadow-xl border border-slate-200/80">
            <div className="rounded-2xl overflow-hidden shadow-inner border border-slate-200 bg-slate-100">
              
              {/* official direct iframe of Modasa coordinates on Malpur road behind HDFC */}
              <iframe 
                src="https://maps.google.com/maps?q=Infinity%20Coaching%20and%20Abacus%20Balaji%20Complex%20Modasa%20Gujarat&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                className="w-full h-[480px] border-none"
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Infinity Coaching and Abacus Modasa Location on Google Maps"
              />

            </div>
            
            {/* Quick Direction Assistance */}
            <div className="p-4 flex flex-col sm:flex-row items-center justify-between text-left text-xs text-slate-500 gap-4">
              <p className="leading-relaxed">
                <strong>Landmark:</strong> Head down Malpur Road toward the ITI campus. Balaji Complex is situated exactly behind the HDFC branch. Spot our prominent gold and blue billboard!
              </p>
              <a 
                href="https://maps.google.com/maps?daddr=2nd+Floor,+Balaji+Complex,+Malpur+Road,+Modasa+Gujarat" 
                target="_blank" 
                rel="noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-full whitespace-nowrap shadow-md transition-all shrink-0"
              >
                Get Directions
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );

  function setFormByField(fld: 'name' | 'phone' | 'message', val: string) {
    setFormData(prev => ({ ...prev, [fld]: val }));
  }
}
