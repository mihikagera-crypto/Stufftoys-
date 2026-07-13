import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, HelpCircle, MessagesSquare, Sparkles } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('adoption');
  const [message, setMessage] = useState('');
  
  // States for submisssions
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) newErrors.name = 'Please provide your name';
    if (!email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!message.trim()) {
      newErrors.message = 'Please write a message';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Please provide a more detailed message (minimum 10 characters)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setIsSubmitting(true);
      
      // Simulate submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        // Reset fields
        setName('');
        setEmail('');
        setMessage('');
      }, 1500);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 my-10" id="contact-section-wrapper">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Brand Connection Information */}
        <div className="col-span-1 md:col-span-5 bg-gradient-to-tr from-brand-pink-dark via-lavender to-brand-blue-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-md">
          {/* Subtle glowing elements in card backdrop */}
          <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-white/10 blur-xl" />
          
          <div className="space-y-6 relative z-10">
            <div>
              <span className="text-[10px] font-sans font-bold bg-white/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Get in Touch
              </span>
              <h2 className="font-display font-black text-3xl mt-3">
                Let\'s Talk About Hugs!
              </h2>
              <p className="font-sans text-xs text-white/80 leading-relaxed mt-2">
                Whether you have custom requests, order inquiries, or want to share a picture of your toy in its new forever home, we would love to hear from you.
              </p>
            </div>

            {/* Direct Connect Options */}
            <div className="space-y-4 text-xs font-sans">
              <div className="flex items-center space-x-3.5 bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="p-2 bg-white/20 rounded-full">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="font-semibold text-[9px] text-white/60 uppercase tracking-widest">E-cuddle Address</p>
                  <p className="font-medium text-sm">support@stufftoys.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="p-2 bg-white/20 rounded-full">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="font-semibold text-[9px] text-white/60 uppercase tracking-widest">Teddy Hotline</p>
                  <p className="font-medium text-sm">+1 (800) 555-COZY</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 bg-white/10 p-3.5 rounded-2xl border border-white/10">
                <div className="p-2 bg-white/20 rounded-full">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="font-semibold text-[9px] text-white/60 uppercase tracking-widest">StuffToys Workshop</p>
                  <p className="font-medium text-xs leading-snug">456 Pastel Meadows, Fluff City, FC 90210</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/20 text-xs font-sans text-white/80 mt-6 md:mt-0">
            <span className="flex items-center space-x-1.5 font-bold uppercase tracking-widest text-[9px] text-cream">
              <Sparkles size={11} className="text-yellow-300 animate-pulse" />
              <span>Response Commitment</span>
            </span>
            <p className="mt-1 leading-normal">Our toy designers and customer care team read every single note. We guarantee a thoughtful response within 24 hours.</p>
          </div>
        </div>

        {/* Right Column: Dynamic Form Card */}
        <div className="col-span-1 md:col-span-7 bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-cream/50 dark:border-zinc-800 shadow-sm flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={validateForm}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Your Full Name</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/15 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.name ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Email Address</label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/15 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.email ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject Selector */}
                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">How can we help?</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-cream dark:border-zinc-700 px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-babyblue bg-cream/15 dark:bg-zinc-800 text-charcoal dark:text-white"
                  >
                    <option value="adoption">Adoption & Order Questions</option>
                    <option value="custom">Custom Plush Commissions</option>
                    <option value="bulk">Wholesale & Bulk Inquiries</option>
                    <option value="feedback">Cuddle Feedback / Fan Mail</option>
                  </select>
                </div>

                {/* Message Box */}
                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Your Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what's on your mind..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/15 dark:bg-zinc-800 text-charcoal dark:text-white ${
                      errors.message ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                    }`}
                  />
                  {errors.message && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.message}</p>}
                </div>

                {/* Submit button with loader */}
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-full bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white font-display font-bold text-sm shadow-md transition-all active:scale-95 duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Hug Message</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 mx-auto flex items-center justify-center text-4xl animate-bounce">
                  💌
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-charcoal dark:text-white">Message Sent!</h3>
                  <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed mt-1.5">
                    Thank you for reaching out to StuffToys! Our team of teddy guardians has safely received your message. We've sent a confirmation to your email and will follow up within 24 hours.
                  </p>
                </div>
                <button
                  id="contact-reset-success"
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2 rounded-full border border-cream dark:border-zinc-700 text-xs font-display font-bold text-zinc-500 dark:text-zinc-300 hover:bg-cream/20"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
