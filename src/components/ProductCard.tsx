import React from 'react';
import { motion } from 'motion/react';
import { Star, Heart, Eye, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (p: Product) => void;
  onAddToWishlist: (p: Product) => void;
  isWishlisted: boolean;
  onQuickView: (p: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
  onQuickView,
}: ProductCardProps) {
  
  // Rating stars helper
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="relative inline-block overflow-hidden">
            <Star size={12} className="text-zinc-300 dark:text-zinc-600" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden h-full">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={12} className="text-zinc-300 dark:text-zinc-600" />);
      }
    }
    return stars;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      id={`product-card-${product.id}`}
      className="group relative bg-white dark:bg-zinc-900 rounded-3xl border border-[#F5E6D3] dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex flex-col h-full"
    >
      {/* Badges / Overlay */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isBestSeller && (
          <span className="px-2.5 py-1 text-[9px] font-sans font-extrabold uppercase tracking-widest rounded-full bg-softpink text-charcoal shadow-sm border border-white/20">
            Best Seller
          </span>
        )}
        {product.isNewArrival && (
          <span className="px-2.5 py-1 text-[9px] font-sans font-extrabold uppercase tracking-widest rounded-full bg-babyblue text-charcoal shadow-sm border border-white/20">
            New Arrival
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        id={`wishlist-toggle-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onAddToWishlist(product);
        }}
        className={`absolute top-3 right-3 z-10 p-2.5 rounded-full shadow-sm hover:scale-105 active:scale-90 transition-transform duration-200 ${
          isWishlisted
            ? 'bg-softpink/30 text-brand-pink-dark dark:bg-pink-900/40 dark:text-softpink'
            : 'bg-white/95 dark:bg-zinc-800/95 text-zinc-400 dark:text-zinc-500 hover:text-brand-pink-dark dark:hover:text-softpink'
        }`}
        aria-label="Add to Wishlist"
      >
        <Heart size={16} className={isWishlisted ? 'fill-current' : ''} />
      </button>

      {/* Image Gallery Wrapper */}
      <div className="relative aspect-square overflow-hidden bg-cream/10 dark:bg-zinc-950/10 cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Hover quick action panel */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
          <button
            id={`quick-view-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 rounded-full bg-white text-charcoal hover:bg-cream hover:scale-105 active:scale-95 transition-all duration-300 shadow-md flex items-center justify-center"
            title="Quick View"
          >
            <Eye size={16} className="text-zinc-600" />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Category */}
          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-blue-dark dark:text-babyblue">
            {product.category}
          </span>

          {/* Product Name */}
          <h3 
            className="font-serif font-bold italic text-lg text-charcoal dark:text-white mt-1 cursor-pointer hover:text-brand-pink-dark dark:hover:text-softpink transition-colors line-clamp-1"
            onClick={() => onQuickView(product)}
          >
            {product.name}
          </h3>

          {/* Star Ratings */}
          <div className="flex items-center space-x-1.5 mt-1.5">
            <div className="flex">{renderStars(product.rating)}</div>
            <span className="text-[11px] font-sans font-medium text-zinc-500 dark:text-zinc-400">
              ({product.reviewsCount})
            </span>
          </div>

          {/* Snippet Description */}
          <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Button Footer */}
        <div className="mt-5 pt-4 border-t border-cream/30 dark:border-zinc-800/50 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-sans text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold">Price</p>
            <span className="font-display font-extrabold text-xl text-charcoal dark:text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {/* Add to Cart button */}
          <button
            id={`add-to-cart-${product.id}`}
            onClick={() => onAddToCart(product)}
            className="flex items-center space-x-1 px-4 py-2 bg-cream hover:bg-babyblue text-charcoal dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700 font-display font-bold text-xs rounded-full transition-all duration-300 active:scale-95"
          >
            <ShoppingCart size={13} className="text-brand-blue-dark dark:text-babyblue" />
            <span>Adopt Me</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
