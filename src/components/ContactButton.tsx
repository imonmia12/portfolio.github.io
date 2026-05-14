import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, Loader2 } from 'lucide-react';

interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
}

export function ContactButton({ label = "Contact Me", onClick }: ContactButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    if (onClick) onClick();
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setIsSuccess(false);
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setIsSuccess(true);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (err) {
      alert("An error occurred. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button 
        onClick={handleOpen}
        className="rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform hover:scale-105"
        style={{
          background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
          boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
          outline: '2px solid white',
          outlineOffset: '-3px'
        }}
      >
        {label}
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 pointer-events-auto">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[30px] shadow-2xl overflow-hidden flex flex-col z-10"
            >
              <button 
                onClick={handleClose}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#D7E2EA] transition-colors z-20"
              >
                <X size={20} />
              </button>
              
              <div className="p-6 sm:p-8 md:p-10 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl leading-none tracking-tight">
                    Get in Touch
                  </h3>
                  <p className="text-[#D7E2EA] font-light text-sm sm:text-base opacity-70">
                    Interested in working together? Fill out the form below.
                  </p>
                </div>

                {isSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 gap-4 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#18011F] border-2 border-[#B600A8] flex items-center justify-center text-[#D7E2EA]">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-xl sm:text-2xl font-medium text-[#D7E2EA] uppercase tracking-wide">Message Sent!</h4>
                    <p className="text-[#D7E2EA] opacity-70 font-light max-w-[250px]">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                    <button 
                      onClick={handleClose}
                      className="mt-4 rounded-full border border-[#D7E2EA] text-[#D7E2EA] px-8 py-2.5 uppercase text-sm tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-[#D7E2EA] text-xs sm:text-sm font-medium uppercase tracking-wider pl-2">Name</label>
                      <input 
                        id="name"
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/20 focus:border-[#B600A8] rounded-2xl px-4 py-3 sm:py-3.5 text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 outline-none transition-colors font-light text-sm sm:text-base"
                      />
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-[#D7E2EA] text-xs sm:text-sm font-medium uppercase tracking-wider pl-2">Email</label>
                      <input 
                        id="email"
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john@example.com"
                        className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/20 focus:border-[#B600A8] rounded-2xl px-4 py-3 sm:py-3.5 text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 outline-none transition-colors font-light text-sm sm:text-base"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[#D7E2EA] text-xs sm:text-sm font-medium uppercase tracking-wider pl-2">Message</label>
                      <textarea 
                        id="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Tell me about your project..."
                        className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/20 focus:border-[#B600A8] rounded-2xl px-4 py-3 sm:py-3.5 text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 outline-none transition-colors font-light text-sm sm:text-base resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 rounded-full px-8 py-3.5 sm:py-4 flex items-center justify-center gap-2 text-sm md:text-base font-medium uppercase tracking-widest text-white transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                      style={{
                        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
