import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Leaf } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
  onGiftGuideClick: () => void;
  heroImagePath: string;
}

export default function Hero({ onShopClick, onGiftGuideClick, heroImagePath }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-cream/60 to-transparent dark:from-zinc-900 dark:via-zinc-900/60 dark:to-transparent py-10 md:py-16">
      
      {/* Soft color decorative blobs in background */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-softpink/30 dark:bg-pink-900/10 blur-3xl -z-10" />
      <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-babyblue/30 dark:bg-blue-900/10 blur-3xl -z-10" />
      <div className="absolute top-40 right-1/3 w-60 h-60 rounded-full bg-lavender/30 dark:bg-purple-900/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-6">
            
            {/* Soft introductory badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-brand-pink-dark dark:text-softpink font-bold uppercase tracking-[0.3em] text-xs"
            >
              NEW SEED COLLECTION 2026
            </motion.div>

            {/* Title & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-serif font-bold italic text-5xl sm:text-6xl xl:text-7xl text-charcoal dark:text-white leading-[1.0] tracking-tight">
                Hugs You'll <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-dark via-lavender to-brand-blue-dark font-serif font-bold not-italic">
                  Never Outgrow.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#333333]/70 dark:text-zinc-300 font-sans leading-relaxed max-w-md mx-auto lg:mx-0">
                Discover our heirloom-quality plush companions, crafted with premium cloud-touch fabric and organic filler, designed for a lifetime of soft comfort.
              </p>
            </motion.div>

            {/* Key trust badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 text-[11px] font-sans text-zinc-500 dark:text-zinc-400"
            >
              <span className="flex items-center space-x-1 bg-white/50 dark:bg-zinc-800/50 px-2.5 py-1 rounded-full border border-cream/20">
                <ShieldCheck size={13} className="text-brand-blue-dark" />
                <span>100% Baby-Safe Certified</span>
              </span>
              <span className="flex items-center space-x-1 bg-white/50 dark:bg-zinc-800/50 px-2.5 py-1 rounded-full border border-cream/20">
                <Leaf size={13} className="text-emerald-500" />
                <span>Clean-PET Eco Filler</span>
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 pt-2"
            >
              <button
                id="hero-shop-cta"
                onClick={onShopClick}
                className="bg-charcoal text-white hover:bg-babyblue hover:text-charcoal dark:bg-white dark:text-charcoal dark:hover:bg-babyblue px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm hover:scale-[1.02] active:scale-95"
              >
                Shop the Collection
              </button>
              <button
                id="hero-gift-cta"
                onClick={onGiftGuideClick}
                className="bg-transparent border border-charcoal/20 dark:border-white/20 text-charcoal dark:text-white hover:bg-cream dark:hover:bg-zinc-800 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-95"
              >
                Interactive Gift Finder
              </button>
            </motion.div>
          </div>

          {/* Right Custom Image Column */}
          <div className="lg:col-span-7 relative flex justify-center">
            
            {/* Playful background frame decoration */}
            <div className="absolute -inset-1 sm:-inset-4 bg-gradient-to-tr from-babyblue/40 via-lavender/40 to-softpink/40 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 rounded-3xl blur-md -z-10 transform rotate-1" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: 'spring', bounce: 0.25 }}
              className="w-full max-w-lg lg:max-w-xl aspect-[16/11] rounded-2xl overflow-hidden shadow-xl border-4 border-white dark:border-zinc-800 relative group"
            >
              {/* Rotating Badge! */}
              <div className="absolute -top-3 -right-3 w-16 h-16 sm:w-20 sm:h-20 bg-[#F8C8DC] text-[#333333] rounded-full flex items-center justify-center border-4 border-white dark:border-zinc-800 shadow-lg transform rotate-12 z-20 animate-float">
                <span className="text-[9px] sm:text-[10px] font-bold text-center leading-tight">TOP<br/>PICK</span>
              </div>

              <img
                src={heroImagePath}
                alt="StuffToys Plush Collection"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms] ease-out"
              />

              {/* Float-in glass card representing premium tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-4 py-3 rounded-xl border border-white/40 dark:border-zinc-700/40 shadow-lg flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🐨</span>
                  <div>
                    <h3 className="font-display font-bold text-xs sm:text-sm text-charcoal dark:text-white leading-tight">
                      Sir Reginald Koala
                    </h3>
                    <p className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-sans">
                      Our new Dapper Limited Edition plushie
                    </p>
                  </div>
                </div>
                <button
                  id="hero-quick-reginald"
                  onClick={onShopClick}
                  className="px-3 py-1.5 bg-brand-blue-dark hover:bg-brand-blue-dark/95 text-white text-[10px] sm:text-xs font-display font-bold rounded-lg transition-colors"
                >
                  Adopt Him
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
