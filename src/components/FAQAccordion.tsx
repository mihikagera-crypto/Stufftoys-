import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Search, HelpCircle, Info, MessagesSquare } from 'lucide-react';
import { FAQItem } from '../types';
import { FAQS } from '../data';

export default function FAQAccordion() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Materials', 'Shipping', 'Gifting', 'Orders'];

  // Filtering FAQS based on category & search query
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(prev => (prev === id ? null : id));
  };

  return (
    <section className="py-12 bg-white/40 dark:bg-zinc-950/20 rounded-3xl border border-cream dark:border-zinc-900 px-6 sm:px-10 max-w-4xl mx-auto my-10 shadow-sm">
      
      {/* Header */}
      <div className="text-center max-w-lg mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cream dark:bg-zinc-800 text-xs font-bold text-brand-pink-dark dark:text-softpink">
          <HelpCircle size={12} />
          <span>HELP & ANSWERS</span>
        </div>
        <h2 className="font-display font-extrabold text-3xl text-charcoal dark:text-white">
          Frequently Asked Questions
        </h2>
        <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400">
          Got questions about our cozy companions? Explore our guide below, or reach out to our customer care team anytime.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="relative max-w-md mx-auto mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" size={18} />
        <input
          type="text"
          placeholder="Type a question (e.g. washing, baby-safe)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 text-sm font-sans rounded-full border border-cream dark:border-zinc-800 bg-cream/20 dark:bg-zinc-900 text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-babyblue transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-sans font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills Bar */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`faq-cat-pill-${cat.toLowerCase()}`}
            onClick={() => {
              setSelectedCategory(cat);
              setOpenFaqId(null);
            }}
            className={`px-4 py-2 rounded-full font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-brand-pink-dark text-white shadow-sm'
                : 'bg-white dark:bg-zinc-800 text-zinc-500 border border-cream/30 dark:border-zinc-700/50 hover:bg-cream/40 dark:hover:bg-zinc-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ Lists */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm font-sans text-zinc-500 dark:text-zinc-400">
              No answers found for "{searchQuery}". Try searching other terms!
            </p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="rounded-2xl border border-cream/40 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs transition-shadow hover:shadow-md"
              >
                {/* Trigger Question bar */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-base text-charcoal dark:text-white focus:outline-none"
                >
                  <span className="pr-4">{faq.question}</span>
                  <div className="p-1 rounded-full bg-cream dark:bg-zinc-800 text-brand-pink-dark">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                {/* Answer Accordion Sheet */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-sm font-sans text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-cream/20 dark:border-zinc-800/40">
                        <p>{faq.answer}</p>
                        <div className="mt-3.5 flex items-center space-x-1.5 text-[10px] font-mono text-brand-blue-dark dark:text-babyblue uppercase tracking-widest font-semibold">
                          <Info size={11} />
                          <span>Filed under: {faq.category} FAQ</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>

      {/* Support Sign-off card */}
      <div className="mt-10 p-5 rounded-2xl bg-pastel-blue-light/30 dark:bg-blue-950/10 border border-blue-100/40 dark:border-blue-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 text-center sm:text-left">
          <span className="text-3xl animate-float">💬</span>
          <div>
            <h4 className="font-display font-extrabold text-sm text-charcoal dark:text-white">Still have questions?</h4>
            <p className="text-[11px] font-sans text-zinc-500 dark:text-zinc-400">Our customer care experts are here to help you daily.</p>
          </div>
        </div>
        <button
          id="faq-help-contact"
          onClick={() => {
            // we'll trigger active tab contact!
            const contactBtn = document.getElementById('nav-link-contact') || document.getElementById('mobile-nav-contact');
            contactBtn?.click();
          }}
          className="px-5 py-2 rounded-full bg-brand-blue-dark text-white font-display font-bold text-xs hover:bg-brand-blue-dark/95 transition-all active:scale-95 shadow-xs"
        >
          Send Us a Note
        </button>
      </div>

    </section>
  );
}
