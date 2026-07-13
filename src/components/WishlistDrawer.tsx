import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (p: Product) => void;
  onMoveToCart: (p: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onMoveToCart,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden" id="wishlist-drawer-backdrop">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs"
        />

        {/* Sliding Panel */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="w-screen max-w-md bg-white dark:bg-zinc-900 shadow-2xl flex flex-col justify-between"
            id="wishlist-panel-wrapper"
          >
            {/* Header */}
            <div className="p-6 border-b border-cream/50 dark:border-zinc-800 flex items-center justify-between bg-cream/10 dark:bg-zinc-950/20">
              <div className="flex items-center space-x-2">
                <Heart size={20} className="text-brand-pink-dark fill-current" />
                <h2 className="font-display font-extrabold text-xl text-charcoal dark:text-white">
                  Your Wishlist
                </h2>
                <span className="text-xs bg-softpink text-charcoal font-semibold px-2.5 py-0.5 rounded-full">
                  {wishlistItems.length}
                </span>
              </div>
              <button
                id="wishlist-drawer-close"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-cream dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable List */}
            <div className="flex-grow p-6 overflow-y-auto">
              {wishlistItems.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <span className="text-5xl animate-float block">💖</span>
                  <h3 className="font-display font-bold text-lg text-charcoal dark:text-white">Wishlist is empty</h3>
                  <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 max-w-[220px] mx-auto leading-relaxed">
                    Tap the heart icon on any plushie to save them here for later cuddles!
                  </p>
                  <button
                    id="wishlist-empty-shop"
                    onClick={onClose}
                    className="mt-2 text-xs font-display font-bold text-brand-pink-dark hover:underline"
                  >
                    Explore Plushies →
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlistItems.map((product) => (
                    <div
                      key={product.id}
                      id={`wishlist-item-${product.id}`}
                      className="flex items-center space-x-3 p-3 rounded-2xl border border-cream/40 dark:border-zinc-800 bg-cream/5 dark:bg-zinc-950/10 hover:border-cream/80 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div className="flex-grow">
                        <h4 className="font-display font-bold text-sm text-charcoal dark:text-white line-clamp-1">
                          {product.name}
                        </h4>
                        <p className="text-[10px] font-sans text-brand-blue-dark dark:text-babyblue font-semibold">
                          {product.category}
                        </p>
                        <p className="font-display font-black text-sm text-charcoal dark:text-zinc-300 mt-1">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>

                      {/* Action buttons on item card */}
                      <div className="flex flex-col gap-2 items-end">
                        <button
                          id={`wishlist-move-${product.id}`}
                          onClick={() => {
                            onMoveToCart(product);
                            onRemoveFromWishlist(product);
                          }}
                          className="p-2 rounded-full bg-cream hover:bg-babyblue text-charcoal dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700 transition-all flex items-center justify-center scale-90"
                          title="Adopt Immediately"
                        >
                          <ShoppingCart size={14} className="text-brand-blue-dark dark:text-babyblue" />
                        </button>
                        
                        <button
                          id={`wishlist-remove-${product.id}`}
                          onClick={() => onRemoveFromWishlist(product)}
                          className="text-zinc-400 hover:text-red-500 p-2 scale-90 transition-colors"
                          title="Remove from favorites"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Panel */}
            {wishlistItems.length > 0 && (
              <div className="p-6 border-t border-cream/50 dark:border-zinc-800 bg-cream/5 dark:bg-zinc-950/20 text-center">
                <button
                  id="wishlist-close-shop"
                  onClick={onClose}
                  className="text-xs font-display font-bold text-brand-pink-dark hover:underline"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
