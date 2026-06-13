import React, { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Direct redirection to school official number +919409415514
    const schoolNumber = '919409415514';
    const text = encodeURIComponent(message);
    window.open(`https://wa.me/${schoolNumber}?text=${text}`, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 font-sans max-w-[calc(100vw-2rem)]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden w-[calc(100vw-2rem)] sm:w-80 mb-4 mr-1 relative"
          >
            {/* Header */}
            <div className="bg-[#075e54] p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                  ∞
                </div>
                <div>
                  <h4 className="font-bold text-sm">Infinity Modasa Desk</h4>
                  <span className="text-[10px] text-teal-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online | Replies instantly
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-[#ece5dd] min-h-[160px] max-h-[220px] overflow-y-auto space-y-3">
              <div className="bg-white rounded-lg p-2.5 shadow-sm text-xs text-slate-800 max-w-[85%] relative">
                <p>Hello there! 👋</p>
                <p className="mt-1">Welcome to Infinity Coaching and Abacus, Modasa. How can we help you or your child today?</p>
                <span className="block text-[8px] text-slate-400 text-right mt-1">9:00 AM</span>
              </div>
              <div className="bg-white rounded-lg p-2.5 shadow-sm text-xs text-slate-800 max-w-[85%] relative">
                <p>Feel free to type your question below. It will open directly in WhatsApp!</p>
                <span className="block text-[8px] text-slate-400 text-right mt-1">9:01 AM</span>
              </div>
            </div>

            {/* Form Footer */}
            <form onSubmit={handleSend} className="p-3 bg-white flex gap-2 border-t border-slate-100">
              <input
                type="text"
                placeholder="Type your question here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 bg-slate-50 text-xs px-3.5 py-2.5 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-800"
              />
              <button
                type="submit"
                className="bg-[#25d366] hover:bg-[#20ba5a] text-white w-9 h-9 flex items-center justify-center rounded-full shadow transition-colors shrink-0 cursor-pointer"
                aria-label="Send to WhatsApp"
              >
                <Send className="w-4 h-4 translate-x-[0.5px]" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-[#25d366] hover:bg-[#20ba5a] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center relative cursor-pointer outline-none border-t border-white/20 select-none"
        id="whatsapp-floating-btn"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="w-7 h-7 translate-x-[0.5px] -translate-y-[0.5px]"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.63 2.016 14.16 1.01 11.535 1.01c-5.436 0-9.861 4.372-9.865 9.801-.001 1.636.45 3.238 1.311 4.645l-.979 3.573 3.655-.959zm12.357-6.382c-.31-.156-1.841-.908-2.128-1.012-.287-.104-.497-.156-.705.156-.208.312-.806 1.012-.988 1.218-.182.208-.364.234-.674.078-.312-.156-1.316-.484-2.507-1.547-.927-.827-1.551-1.849-1.733-2.162-.182-.312-.019-.481.137-.636.141-.139.312-.364.468-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.705-1.7-.965-2.327-.253-.61-.51-.527-.705-.537-.182-.01-.39-.012-.598-.012-.208 0-.546.078-.832.39-.286.312-1.092 1.066-1.092 2.6s1.118 3.016 1.274 3.224c.156.208 2.199 3.357 5.328 4.704.743.322 1.325.514 1.777.658.749.237 1.43.203 1.968.123.6-.09 1.841-.752 2.1-1.442.259-.69.259-1.285.182-1.404-.078-.119-.287-.195-.597-.35z"/>
        </svg>
        <span className="absolute top-1.5 right-1.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
      </motion.button>
    </div>
  );
}
