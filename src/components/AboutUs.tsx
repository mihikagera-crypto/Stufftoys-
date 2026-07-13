import { motion } from 'motion/react';
import { Heart, Sparkles, ShieldCheck, Leaf, HeartHandshake, Award } from 'lucide-react';

export default function AboutUs() {
  const brandPillars = [
    {
      icon: <ShieldCheck className="text-brand-blue-dark dark:text-babyblue" size={24} />,
      title: 'Safety-First Design',
      description: 'Every eye, button, and stitch is safety-locked. Our newborn range features 100% embroidered details, completely eliminating choking hazards.'
    },
    {
      icon: <Leaf className="text-emerald-500" size={24} />,
      title: 'Eco-Friendly Hearts',
      description: 'We care about the planet our children will inherit. All of our plushies are filled with 100% certified clean, recycled PET polyester stuffing.'
    },
    {
      icon: <Award className="text-amber-500" size={24} />,
      title: 'Heirloom Craftsmanship',
      description: 'StuffToys are made to last. With double-stitched seams and high-density premium fabrics, they are robust enough to withstand decades of hugs.'
    },
    {
      icon: <HeartHandshake className="text-brand-pink-dark" size={24} />,
      title: 'The Cuddle Workshop',
      description: 'Our small-batch artisan workshop handcrafts our custom accessories, like the dapper knits and silk collars found on our Limited Editions.'
    }
  ];

  return (
    <div className="space-y-16 max-w-5xl mx-auto px-4 my-10" id="about-section-wrapper">
      
      {/* Editorial Hero Block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        <div className="col-span-1 md:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-cream dark:bg-zinc-800 text-xs font-bold text-brand-pink-dark">
            <Heart size={12} />
            <span>OUR JOURNEY</span>
          </div>
          <h2 className="font-serif font-bold italic text-3xl sm:text-4xl text-charcoal dark:text-white leading-tight">
            Designed for Comfort, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-dark to-brand-blue-dark font-serif font-bold not-italic">
              Loved for Generations.
            </span>
          </h2>
          <p className="font-sans text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            StuffToys was born in 2022 from a simple, warm observation: a stuffed toy is never just a toy. It is a quiet listener, a comforting bedtime guardian, a travel companion, and a lifelong keeper of childhood secrets. 
          </p>
          <p className="font-sans text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Frustrated by the harsh chemicals, cheap synthetic fabrics, and loose plastics found in modern department store toys, our founders set out to establish a cozy sanctuary where toy design is treated as a premium art form.
          </p>
          <p className="font-sans text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-semibold italic text-brand-pink-dark">
            "Because everyone—no matter their age—deserves a cuddle companion they will never outgrow."
          </p>
        </div>

        {/* Decorative Visual Card */}
        <div className="col-span-1 md:col-span-5 relative flex justify-center">
          <div className="absolute -inset-2 bg-gradient-to-tr from-softpink/30 to-babyblue/30 rounded-3xl blur-md -z-10 transform -rotate-1" />
          <div className="p-6 bg-white dark:bg-zinc-900 border border-cream rounded-3xl shadow-sm text-center space-y-4 max-w-sm">
            <span className="text-5xl animate-float block">🧸</span>
            <h3 className="font-serif font-bold italic text-base text-charcoal dark:text-white">Our Stitch Guarantee</h3>
            <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Every StuffToys companion undergoes a rigorous 14-point safety check and seam test at our meadows workshop before being nested into their luxury gift drawstring bag.
            </p>
            <div className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-bold">
              EST. 2022 • SECURE HANDSTITCHED
            </div>
          </div>
        </div>

      </div>

      {/* Brand Pillars Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-md mx-auto space-y-1.5">
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-pink-dark">
            OUR CORE VALUES
          </span>
          <h3 className="font-serif font-bold italic text-2xl text-charcoal dark:text-white">
            What makes a plush companion premium?
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          {brandPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              id={`pillar-card-${idx}`}
              className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-cream/40 dark:border-zinc-800 shadow-xs flex items-start space-x-4 hover:shadow-md hover:scale-[1.01] transition-all duration-300"
            >
              <div className="p-3 bg-cream dark:bg-zinc-800 rounded-2xl flex-shrink-0 animate-float" style={{ animationDelay: `${idx * 0.4}s` }}>
                {pillar.icon}
              </div>
              <div>
                <h4 className="font-serif font-bold italic text-base text-charcoal dark:text-white">
                  {pillar.title}
                </h4>
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1.5">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
