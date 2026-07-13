import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Star, ShoppingCart, ShieldCheck, Leaf, Sparkles, Check, Truck } from 'lucide-react';
import { Product } from '../types';
import { REVIEWS } from '../data';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, qty: number) => void;
  onAddToWishlist: (p: Product) => void;
  isWishlisted: boolean;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
}: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeSubTab, setActiveSubTab] = useState<'story' | 'specs' | 'care'>('story');
  
  if (!product) return null;

  // Filter reviews matching current product name
  const productReviews = REVIEWS.filter(r => r.productName === product.name);

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  // Rating stars helper
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={16} 
          className={i <= Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-zinc-300 dark:text-zinc-600"} 
        />
      );
    }
    return stars;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id="product-details-backdrop">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal Center Wrapper */}
        <div className="flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            id={`details-modal-${product.id}`}
            className="w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-[#F5E6D3] dark:border-zinc-800 grid grid-cols-1 md:grid-cols-12 relative z-10 max-h-[90vh] md:max-h-[85vh]"
          >
            {/* Close Button */}
            <button
              id="details-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 dark:bg-zinc-800/80 hover:bg-white dark:hover:bg-zinc-700 hover:scale-105 shadow-sm text-zinc-600 dark:text-zinc-300 transition-all duration-300"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Left Image Section */}
            <div className="col-span-1 md:col-span-6 bg-cream/10 dark:bg-zinc-950/20 relative flex items-center justify-center h-72 md:h-auto overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isBestSeller && (
                  <span className="bg-softpink text-charcoal text-[9px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                    Bestselling Cuddle
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="bg-babyblue text-charcoal text-[9px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
                    Newly Added
                  </span>
                )}
              </div>
            </div>

            {/* Right Information Section */}
            <div className="col-span-1 md:col-span-6 p-6 sm:p-8 overflow-y-auto flex flex-col h-[60vh] md:h-[85vh] justify-between">
              <div>
                {/* Category & Tags */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-sans font-bold uppercase tracking-widest text-brand-blue-dark dark:text-babyblue">
                    {product.category}
                  </span>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="text-[11px] font-sans bg-cream dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-full">
                    Age: {product.ageRecommendation}
                  </span>
                </div>

                {/* Title */}
                <h2 className="font-serif font-bold italic text-2xl sm:text-3xl text-charcoal dark:text-white mt-2">
                  {product.name}
                </h2>

                {/* Rating Info */}
                <div className="flex items-center space-x-2 mt-2">
                  <div className="flex">{renderStars(product.rating)}</div>
                  <span className="text-sm font-sans font-semibold text-charcoal dark:text-white">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-xs font-sans text-zinc-400 dark:text-zinc-500">
                    ({product.reviewsCount} customer reviews)
                  </span>
                </div>

                {/* Pricing & Stock Alert */}
                <div className="flex items-center justify-between mt-4 p-3 rounded-2xl bg-cream/30 dark:bg-zinc-800/30 border border-cream/20">
                  <div>
                    <p className="text-[10px] font-sans text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold">Adoption Fee</p>
                    <span className="font-display font-black text-2xl text-charcoal dark:text-white">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center space-x-1.5 text-xs text-amber-600 dark:text-amber-400 font-semibold bg-amber-50 dark:bg-amber-950/20 px-2.5 py-1 rounded-full">
                      <Sparkles size={12} className="animate-spin" />
                      <span>Limited Stock Left</span>
                    </span>
                    <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">Handcrafted in small batches</p>
                  </div>
                </div>

                {/* Custom Subtabs: Story vs Specs vs Care */}
                <div className="flex border-b border-cream/50 dark:border-zinc-800 mt-6 mb-4">
                  {(['story', 'specs', 'care'] as const).map((tab) => (
                    <button
                      key={tab}
                      id={`modal-tab-${tab}`}
                      onClick={() => setActiveSubTab(tab)}
                      className={`py-2 px-4 text-xs font-display font-bold tracking-wider uppercase border-b-2 transition-colors relative ${
                        activeSubTab === tab
                          ? 'border-brand-pink-dark text-brand-pink-dark dark:text-softpink'
                          : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                      }`}
                    >
                      {tab === 'story' ? 'Cuddle Story' : tab === 'specs' ? 'Materials & Size' : 'Care Tips'}
                    </button>
                  ))}
                </div>

                {/* Subtab Contents */}
                <div className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 font-sans min-h-[90px]">
                  {activeSubTab === 'story' && (
                    <p className="whitespace-pre-line">{product.longDescription}</p>
                  )}
                  {activeSubTab === 'specs' && (
                    <ul className="space-y-1.5 list-disc list-inside">
                      <li><strong className="text-charcoal dark:text-white">Dimensions:</strong> {product.dimensions}</li>
                      <li><strong className="text-charcoal dark:text-white">Fabric Shell:</strong> {product.materials}</li>
                      <li><strong className="text-charcoal dark:text-white">Tags:</strong> {product.tags.join(', ')}</li>
                    </ul>
                  )}
                  {activeSubTab === 'care' && (
                    <p className="bg-pastel-blue-light/40 dark:bg-blue-950/10 p-3 rounded-xl border border-blue-100/30">
                      🧼 <strong className="text-charcoal dark:text-white">Washing Instructions:</strong> {product.careInstructions}
                    </p>
                  )}
                </div>

                {/* Trust Signatures */}
                <div className="grid grid-cols-2 gap-3 mt-6 text-[11px] font-sans text-zinc-500 dark:text-zinc-400 border-t border-cream/30 dark:border-zinc-800/30 pt-4">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck size={14} className="text-brand-blue-dark" />
                    <span>Hypoallergenic plush fibres</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Leaf size={14} className="text-emerald-500" />
                    <span>Clean eco-friendly filler</span>
                  </div>
                  <div className="flex items-center space-x-1.5 col-span-2">
                    <Truck size={14} className="text-indigo-500" />
                    <span>Ships inside clean luxury keepsake bags</span>
                  </div>
                </div>

                {/* Specific Inline Customer Reviews */}
                {productReviews.length > 0 && (
                  <div className="mt-6 bg-cream/20 dark:bg-zinc-800/20 p-4 rounded-2xl border border-cream/30 dark:border-zinc-800/30">
                    <h4 className="text-xs font-display font-bold text-charcoal dark:text-white mb-2.5">Adoptive Parents Say</h4>
                    {productReviews.map((rev) => (
                      <div key={rev.id} className="text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-charcoal dark:text-white">{rev.name}</span>
                          <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/20 px-1.5 rounded-full flex items-center">
                            <Check size={8} className="mr-0.5" /> Verified Parent
                          </span>
                        </div>
                        <p className="text-zinc-500 dark:text-zinc-400 mt-1 italic">"{rev.comment}"</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Purchase Bar */}
              <div className="border-t border-cream/50 dark:border-zinc-800 mt-6 pt-5 flex items-center space-x-4">
                
                {/* Quantity Incrementor */}
                <div className="flex items-center border border-cream dark:border-zinc-700 bg-cream/20 dark:bg-zinc-800 rounded-full px-1.5 py-1">
                  <button
                    id="qty-decrement"
                    onClick={decrementQty}
                    className="w-8 h-8 rounded-full hover:bg-cream dark:hover:bg-zinc-700 flex items-center justify-center text-sm text-charcoal dark:text-white active:scale-90 transition-transform font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-sans font-bold text-charcoal dark:text-white">
                    {quantity}
                  </span>
                  <button
                    id="qty-increment"
                    onClick={incrementQty}
                    className="w-8 h-8 rounded-full hover:bg-cream dark:hover:bg-zinc-700 flex items-center justify-center text-sm text-charcoal dark:text-white active:scale-90 transition-transform font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart & Wishlist row */}
                <div className="flex-grow flex gap-3">
                  <button
                    id="modal-add-to-cart-btn"
                    onClick={() => {
                      onAddToCart(product, quantity);
                      onClose();
                    }}
                    className="flex-grow flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-[#333333] hover:bg-babyblue text-white hover:text-charcoal dark:bg-white dark:text-charcoal dark:hover:bg-babyblue font-sans font-bold text-xs uppercase tracking-widest shadow-md transition-all active:scale-95 duration-300"
                  >
                    <ShoppingCart size={15} />
                    <span>Adopt Companion ({quantity})</span>
                  </button>

                  <button
                    id="modal-wishlist-toggle"
                    onClick={() => onAddToWishlist(product)}
                    className={`p-3 rounded-full border transition-all duration-300 active:scale-90 ${
                      isWishlisted
                        ? 'border-brand-pink-dark bg-softpink/30 text-brand-pink-dark dark:bg-pink-900/40 dark:text-softpink'
                        : 'border-cream dark:border-zinc-700 text-zinc-400 dark:text-zinc-500 hover:text-brand-pink-dark dark:hover:text-softpink bg-white dark:bg-zinc-800'
                    }`}
                    aria-label="Add to Wishlist"
                  >
                    <Heart size={16} className={isWishlisted ? 'fill-current' : ''} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
