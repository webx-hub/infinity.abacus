import React, { useState } from 'react';
import { X, Send, CheckCircle2, User, Phone, Mail, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryForm({ isOpen, onClose }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    grade: 'Class 10 (GSEB)',
    courseInterested: 'School Tuition Programs',
    comments: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone) {
      alert('Kindly fill in the Student Name & mobile number to register.');
      return;
    }

    // Save lead into localStorage for simulator demo persistence!
    const existingLeads = JSON.parse(localStorage.getItem('portal_leads') || '[]');
    const newLead = {
      ...formData,
      id: 'lead-' + Date.now(),
      submittedAt: new Date().toLocaleDateString()
    };
    existingLeads.push(newLead);
    localStorage.setItem('portal_leads', JSON.stringify(existingLeads));

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        grade: 'Class 10 (GSEB)',
        courseInterested: 'School Tuition Programs',
        comments: ''
      });
      onClose();
    }, 4500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-primary/70 backdrop-blur-sm"
        />

        {/* Modal Main container */}
        <motion.div
          initial={{ scale: 0.95, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 30, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 relative z-10"
        >
          {/* Header section with brand colors */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 p-6 text-white relative">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-1.5 rounded-full text-slate-100 transition-colors cursor-pointer"
              aria-label="Close form"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="pr-8">
              <span className="text-amber-400 text-xs font-bold tracking-wider uppercase font-sans">
                Infinity Education Modasa
              </span>
              <h3 className="text-xl md:text-2xl font-display font-black mt-1 text-white">
                Online Admission Inquiry 2026-27
              </h3>
              <p className="text-xs text-slate-200 mt-2">
                Express interest in school coaching, abacus, or olympiads to book a seat.
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 px-4 space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto shadow-md border border-emerald-105">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <h4 className="text-2xl font-black text-slate-900">Inquiry Received Successfully!</h4>
                <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                  <p className="font-sans">Thank you for expressing interest in <strong>Infinity Coaching & Abacus</strong>, Modasa.</p>
                  <p className="bg-slate-50 p-3 text-xs rounded-2xl border border-slate-200 text-slate-700 font-sans">
                    A personalized brochure and curriculum framework have been prioritized for student: <span className="font-bold text-slate-900">{formData.studentName}</span>.
                  </p>
                  <p className="text-xs text-amber-700 font-bold font-sans">Our counselor will review and call you on {formData.phone} shortly.</p>
                </div>
                <div className="pt-4 text-[11px] text-gray-400 font-sans font-medium">
                  Closing window dynamically in a moment...
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs md:text-sm">
                
                {/* Student Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-amber-600 shrink-0" />
                    Student Full Name <span className="text-red-505">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Enter candidate name"
                    className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 px-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors font-sans"
                  />
                </div>

                {/* Parent Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Parent / Guardian Name
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Father's or Mother's name"
                    className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 px-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                      Parent Mobile Number <span className="text-red-505">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 94094 XXXXX"
                      className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 px-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors font-sans"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. name@domain.com"
                      className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 px-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Grade / Age Group */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-amber-600 shrink-0" />
                      Grade or Level
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 px-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-sans"
                    >
                      <option>Class 5 (GSEB/CBSE)</option>
                      <option>Class 6 (GSEB/CBSE)</option>
                      <option>Class 7 (GSEB/CBSE)</option>
                      <option>Class 8 (GSEB/CBSE)</option>
                      <option>Class 9 (GSEB/CBSE)</option>
                      <option>Class 10 (GSEB)</option>
                      <option>Class 10 (CBSE)</option>
                      <option>Class 11/12 Foundation</option>
                      <option>Abacus Junior (Age 5-7)</option>
                      <option>Abacus Senior (Age 8-14)</option>
                    </select>
                  </div>

                   {/* Interested Program */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Preferred Program
                    </label>
                    <select
                      name="courseInterested"
                      value={formData.courseInterested}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 px-3.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-sans"
                    >
                      <option>School Tuition Programs</option>
                      <option>Abacus Genius Training</option>
                      <option>Competitive Exam Prep</option>
                      <option>Mathematics Excellence Program</option>
                      <option>Core Science Coaching</option>
                      <option>IIT-NEET Integrated Foundation</option>
                    </select>
                  </div>
                </div>

                {/* Question / Remarks */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Specific Student Needs or Notes
                  </label>
                  <textarea
                    rows={3}
                    name="comments"
                    value={formData.comments}
                    onChange={handleChange}
                    placeholder="e.g. Needs specialized mathematics focus or Vedic math guidance..."
                    className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2 px-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors font-sans"
                  />
                </div>

                <div className="pt-2 text-[10px] text-gray-400 leading-relaxed font-sans">
                  By clicking Submit, you authorize representatives from Infinity Coaching and Abacus to call or message you for career counselling.
                </div>

                {/* CTAs */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-750 font-bold py-3 px-4 rounded-full transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-bold py-3 px-4 rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit Inquiry Form
                  </button>
                </div>

              </form>
            )}
          </div>
        </motion.div>
      </div>	
    </AnimatePresence>
  );
}
