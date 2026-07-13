import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { GIFT_RECIPIENTS, SAMPLE_PRODUCTS } from '../data';

interface GiftGuideProps {
  onAddToCart: (p: Product) => void;
  onAddToWishlist: (p: Product) => void;
  wishlistIds: string[];
  onQuickView: (p: Product) => void;
}

export default function GiftGuide({
  onAddToCart,
  onAddToWishlist,
  wishlistIds,
  onQuickView,
}: GiftGuideProps) {
  const [selectedRecipientId, setSelectedRecipientId] = useState<string>('baby');

  const selectedRecipient = GIFT_RECIPIENTS.find(r => r.id === selectedRecipientId);

  // Match products intersecting with recipient's tags
  const matchedProducts = SAMPLE_PRODUCTS.filter((product) => {
    if (!selectedRecipient) return false;
    // Check if category matches or tags overlap
    const hasTagOverlap = product.tags.some(tag => selectedRecipient.tags.includes(tag));
    const matchesCategory = 
      (selectedRecipientId === 'baby' && product.category === 'Baby Plushies') ||
      (selectedRecipientId === 'collectors' && product.category === 'Limited Edition');
    
    return hasTagOverlap || matchesCategory;
  });

  return (
    <section className="py-12 bg-cream/10 dark:bg-zinc-950/20 rounded-3xl border border-cream dark:border-zinc-900 px-6 sm:px-10 max-w-6xl mx-auto my-10 shadow-sm" id="gift-guide-section">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-softpink/20 text-xs font-bold text-brand-pink-dark">
          <Gift size={12} className="animate-float" />
          <span>STUFFTOYS MATCHMAKER</span>
        </div>
        <h2 className="font-serif font-bold italic text-3xl text-charcoal dark:text-white">
          Interactive Gift Finder
        </h2>
        <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400">
          Not sure which cuddly companion is right? Choose who you're shopping for, and our smart recommendation helper will suggest the absolute best match!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Recipient Selector Cards */}
        <div className="col-span-1 lg:col-span-4 space-y-3.5">
          <h3 className="text-[11px] font-sans font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2 pl-1">
            Step 1: Who is receiving the gift?
          </h3>
          {GIFT_RECIPIENTS.map((rec) => {
            const isSelected = selectedRecipientId === rec.id;
            return (
              <button
                key={rec.id}
                id={`gift-rec-btn-${rec.id}`}
                onClick={() => setSelectedRecipientId(rec.id)}
                className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 flex items-center space-x-4 ${
                  isSelected
                    ? 'bg-white dark:bg-zinc-800 border-brand-pink-dark shadow-md scale-[1.02]'
                    : 'bg-white/40 dark:bg-zinc-900/40 border-cream/50 dark:border-zinc-800 hover:bg-white dark:hover:bg-zinc-800 hover:border-cream'
                }`}
              >
                <span className="text-3xl bg-cream dark:bg-zinc-700/60 p-2.5 rounded-xl block">
                  {rec.emoji}
                </span>
                <div className="flex-grow">
                  <h4 className="font-serif font-bold italic text-sm text-charcoal dark:text-white">
                    {rec.name}
                  </h4>
                  <p className="text-[11px] font-sans text-zinc-500 dark:text-zinc-400 leading-normal mt-0.5">
                    {rec.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Recommendations Feed Grid */}
        <div className="col-span-1 lg:col-span-8 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-cream/60 dark:border-zinc-800 shadow-xs min-h-[380px] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between border-b border-cream/50 dark:border-zinc-800 pb-4 mb-6 gap-2">
              <div>
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-blue-dark">
                  RECOMMENDED RESULTS
                </span>
                <h4 className="font-serif font-bold italic text-lg text-charcoal dark:text-white flex items-center">
                  Perfect for {selectedRecipient?.name} <Sparkles size={14} className="ml-1.5 text-yellow-400 animate-pulse" />
                </h4>
              </div>
              <span className="text-xs font-sans text-zinc-400 dark:text-zinc-500 font-semibold bg-cream/30 px-3 py-1 rounded-full">
                {matchedProducts.length} Companion Matches
              </span>
            </div>

            {/* Recommendations Grid Feed */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedRecipientId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {matchedProducts.map((p) => {
                  const isWish = wishlistIds.includes(p.id);
                  return (
                    <div
                      key={p.id}
                      id={`gift-match-${p.id}`}
                      className="group/match flex items-center space-x-3 p-3 rounded-2xl border border-cream/30 dark:border-zinc-800 bg-cream/10 dark:bg-zinc-950/10 hover:bg-cream/20 dark:hover:bg-zinc-800/40 hover:scale-[1.01] transition-all duration-300"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-xl object-cover cursor-pointer"
                        onClick={() => onQuickView(p)}
                      />
                      <div className="flex-grow min-w-0">
                        <span className="text-[9px] font-sans font-extrabold text-brand-pink-dark uppercase tracking-wider bg-white dark:bg-zinc-900 px-1.5 py-0.5 rounded border border-cream/30">
                          {p.category}
                        </span>
                        <h5
                          className="font-serif font-bold italic text-sm text-charcoal dark:text-white mt-1 cursor-pointer hover:text-brand-pink-dark truncate"
                          onClick={() => onQuickView(p)}
                        >
                          {p.name}
                        </h5>
                        <p className="font-display font-black text-sm text-charcoal dark:text-zinc-300 mt-1">
                          ${p.price.toFixed(2)}
                        </p>
                        
                        {/* Action triggers */}
                        <div className="flex gap-2 mt-2">
                          <button
                            id={`gift-add-${p.id}`}
                            onClick={() => onAddToCart(p)}
                            className="flex items-center space-x-1 px-3 py-1 bg-white hover:bg-babyblue text-charcoal dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700 text-[10px] font-display font-bold rounded-full shadow-xs border border-cream/40 transition-colors"
                          >
                            <ShoppingCart size={10} className="text-brand-blue-dark dark:text-babyblue" />
                            <span>Adopt</span>
                          </button>
                          
                          <button
                            id={`gift-wish-${p.id}`}
                            onClick={() => onAddToWishlist(p)}
                            className={`p-1.5 rounded-full border text-[10px] shadow-xs transition-colors ${
                              isWish
                                ? 'bg-softpink/30 text-brand-pink-dark border-brand-pink-dark'
                                : 'bg-white dark:bg-zinc-800 text-zinc-400 border-cream/40 dark:border-zinc-700'
                            }`}
                          >
                            <Heart size={10} className={isWish ? 'fill-current' : ''} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 pt-4 border-t border-cream/40 text-center">
            <p className="text-[10px] font-sans text-zinc-400 dark:text-zinc-500">
              🎁 Custom handwritten greeting card with signature gift pouches are available during checkout.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
