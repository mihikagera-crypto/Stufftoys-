import { motion } from 'motion/react';

interface CategoriesSectionProps {
  onCategorySelect: (category: string) => void;
}

export default function CategoriesSection({ onCategorySelect }: CategoriesSectionProps) {
  const categories = [
    {
      id: 'Teddy Bears',
      name: 'Teddy Bears',
      description: 'Heirloom-grade traditional fluffy bears',
      emoji: '🧸',
      bgColor: 'bg-cream dark:bg-amber-950/20',
      borderColor: 'border-amber-200/50 dark:border-amber-900/30',
      iconColor: 'bg-amber-100 dark:bg-amber-900/40',
      badge: 'Classic Choice'
    },
    {
      id: 'Animal Plushies',
      name: 'Animal Plushies',
      description: 'Forest, arctic, ocean & safari friends',
      emoji: '🐰',
      bgColor: 'bg-pastel-pink-light dark:bg-pink-950/20',
      borderColor: 'border-pink-200/50 dark:border-pink-900/30',
      iconColor: 'bg-softpink/30 dark:bg-pink-900/40',
      badge: 'Most Popular'
    },
    {
      id: 'Fantasy Plushies',
      name: 'Fantasy Plushies',
      description: 'Magical unicorns, dragons & mythical beasts',
      emoji: '🦄',
      bgColor: 'bg-pastel-lavender-light dark:bg-purple-950/20',
      borderColor: 'border-purple-200/50 dark:border-purple-900/30',
      iconColor: 'bg-lavender/30 dark:bg-purple-900/40',
      badge: 'Magical Dreams'
    },
    {
      id: 'Baby Plushies',
      name: 'Baby Plushies',
      description: '100% embroidered safe newborn cuddle companions',
      emoji: '🐑',
      bgColor: 'bg-pastel-blue-light dark:bg-blue-950/20',
      borderColor: 'border-blue-200/50 dark:border-blue-900/30',
      iconColor: 'bg-babyblue/30 dark:bg-blue-900/40',
      badge: 'Organic & Safe'
    },
    {
      id: 'Limited Edition',
      name: 'Limited Edition',
      description: 'Dapper collectibles with custom knitwear accessories',
      emoji: '🐨',
      bgColor: 'bg-cream/50 dark:bg-zinc-800/30',
      borderColor: 'border-cream dark:border-zinc-700/50',
      iconColor: 'bg-zinc-100 dark:bg-zinc-800',
      badge: 'Rare Keepsakes'
    }
  ];

  return (
    <section className="py-14 bg-white dark:bg-zinc-950/20 border-y border-cream/30 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-sans font-bold text-brand-pink-dark dark:text-softpink tracking-wider uppercase">
            CHOOSE YOUR ADVENTURE
          </span>
          <h2 className="font-serif font-bold italic text-3xl sm:text-4xl text-charcoal dark:text-white mt-1.5">
            Featured Categories
          </h2>
          <p className="font-sans text-sm text-[#333333]/70 dark:text-zinc-400 mt-2">
            Every plushie has a story. Find the perfect category designed specifically for comfort, sensory play, and collecting.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => onCategorySelect(cat.id)}
              id={`cat-card-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
              className={`group cursor-pointer rounded-2xl p-5 border border-[#F5E6D3] ${cat.bgColor} hover:shadow-lg hover:shadow-zinc-100/50 dark:hover:shadow-transparent hover:scale-[1.03] active:scale-98 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider bg-white/80 dark:bg-zinc-900/80 px-2 py-0.5 rounded-full border border-cream/40 text-charcoal dark:text-zinc-300">
                    {cat.badge}
                  </span>
                </div>

                {/* Emoji Indicator */}
                <div className={`w-12 h-12 rounded-full ${cat.iconColor} flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform duration-300`}>
                  <span className="animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                    {cat.emoji}
                  </span>
                </div>

                <h3 className="font-serif font-bold italic text-lg text-charcoal dark:text-white mt-4 group-hover:text-brand-pink-dark dark:group-hover:text-softpink transition-colors">
                  {cat.name}
                </h3>
                
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Action indicator link */}
              <div className="mt-5 flex items-center text-xs font-display font-bold text-brand-blue-dark dark:text-babyblue group-hover:translate-x-1.5 transition-transform duration-300">
                <span>Explore Shop</span>
                <span className="ml-1">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
