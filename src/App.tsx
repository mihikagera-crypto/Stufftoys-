import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowRight, ShieldCheck, RefreshCw, Mail, Heart, ShoppingCart, Eye, ArrowUp, Instagram, ChevronRight, Leaf } from 'lucide-react';

// Core types & data
import { Product, CartItem } from './types';
import { SAMPLE_PRODUCTS, REVIEWS } from './data';

// Custom components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoriesSection from './components/CategoriesSection';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import FAQAccordion from './components/FAQAccordion';
import ContactForm from './components/ContactForm';
import GiftGuide from './components/GiftGuide';
import AboutUs from './components/AboutUs';

export default function App() {
  // Navigation & Page Tab State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Wishlist States
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('stufftoys_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem('stufftoys_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // UI Panels toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Theme & Preferences
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('stufftoys_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });
  const [giftWrapping, setGiftWrapping] = useState(false);

  // Shop page interactive filters
  const [sortBy, setSortBy] = useState<string>('default');
  const [priceRange, setPriceRange] = useState<number>(50);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Back to top button state
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Apply dark mode theme class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('stufftoys_dark_mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Sync Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('stufftoys_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync Wishlist to LocalStorage
  useEffect(() => {
    localStorage.setItem('stufftoys_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Monitor scroll for Back-to-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
    // Open cart automatically to show feedback
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (id: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist Handlers
  const handleAddToWishlist = (product: Product) => {
    setWishlistItems((prevItems) => {
      const exists = prevItems.some((item) => item.id === product.id);
      if (exists) {
        // Toggle behavior: remove if exists
        return prevItems.filter((item) => item.id !== product.id);
      }
      return [...prevItems, product];
    });
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product, 1);
  };

  // Navigation callbacks
  const handleCategorySelectFromHome = (category: string) => {
    setSelectedCategory(category);
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to top helper
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle newsletter subscription
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/\S+@\S+\.\S+/.test(newsletterEmail)) return;
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 2000);
  };

  // Filter and Sort Products for the Shop page
  const filteredProducts = SAMPLE_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price <= priceRange;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesPrice && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default sorting
  });

  // Home Page filtered listings
  const bestSellers = SAMPLE_PRODUCTS.filter((p) => p.isBestSeller);
  const newArrivals = SAMPLE_PRODUCTS.filter((p) => p.isNewArrival);

  // Asset paths
  const heroImg = '/src/assets/images/stufftoys_hero_1783954638933.jpg';

  return (
    <div className="min-h-screen flex flex-col justify-between transition-colors duration-300 dark:bg-zinc-950 dark:text-white">
      
      {/* Dynamic Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlistItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* Main Page Routing Wrapper */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16 pb-16"
            >
              {/* Hero Banner Section */}
              <Hero
                onShopClick={() => handleCategorySelectFromHome('All')}
                onGiftGuideClick={() => setActiveTab('gift-guide')}
                heroImagePath={heroImg}
              />

              {/* Categories Shelf */}
              <CategoriesSection onCategorySelect={handleCategorySelectFromHome} />

              {/* Best Sellers Grid */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-end justify-between mb-8 gap-4">
                  <div>
                    <span className="text-xs font-sans font-bold text-brand-pink-dark dark:text-softpink tracking-wider uppercase">
                      CRITICALLY ACCLAIMED HUGS
                    </span>
                    <h2 className="font-serif font-bold italic text-3xl sm:text-4xl text-charcoal dark:text-white mt-1">
                      Our Best Sellers
                    </h2>
                  </div>
                  <button
                    id="home-all-bestsellers"
                    onClick={() => handleCategorySelectFromHome('All')}
                    className="flex items-center space-x-1 text-sm font-display font-bold text-brand-blue-dark dark:text-babyblue hover:translate-x-1 transition-transform"
                  >
                    <span>Adopt a Best Seller</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {bestSellers.slice(0, 4).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={(p) => handleAddToCart(p, 1)}
                      onAddToWishlist={handleAddToWishlist}
                      isWishlisted={wishlistItems.some((w) => w.id === product.id)}
                      onQuickView={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              </section>

              {/* High-Fidelity Editorial: Why Choose StuffToys */}
              <section className="bg-cream/40 dark:bg-zinc-900/40 border-y border-cream/30 dark:border-zinc-800/50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left block: Trust indicators */}
                    <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
                      <span className="text-xs font-sans font-bold text-brand-pink-dark tracking-wider uppercase">
                        THE STUFFTOYS DIFFERENCE
                      </span>
                      <h3 className="font-serif font-bold italic text-3xl sm:text-4xl text-charcoal dark:text-white leading-tight">
                        Lovingly Crafted, <br />
                        Heirloom Quality Stuffed Toys
                      </h3>
                      <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        We believe that every plush friend deserves to be made with respect for the children who hold them and the environment they grow up in. That is why we source only hypoallergenic fibers and organic textiles.
                      </p>
                      
                      <div className="flex justify-center lg:justify-start gap-4">
                        <button
                          id="diff-learn-more"
                          onClick={() => setActiveTab('about')}
                          className="px-6 py-2.5 rounded-full bg-charcoal dark:bg-zinc-800 text-white hover:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-display font-bold transition-colors"
                        >
                          Learn Our Story
                        </button>
                      </div>
                    </div>

                    {/* Right block: Pillars */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-cream/50 dark:border-zinc-800 flex items-start space-x-3 shadow-xs">
                        <span className="text-3xl bg-cream dark:bg-zinc-800 p-2 rounded-xl">🧸</span>
                        <div>
                          <h4 className="font-display font-bold text-sm text-charcoal dark:text-white">Premium Double Stitch</h4>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans mt-1">Stitch seams are double-reinforced to endure endless toddler adventures.</p>
                        </div>
                      </div>

                      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-cream/50 dark:border-zinc-800 flex items-start space-x-3 shadow-xs">
                        <span className="text-3xl bg-cream dark:bg-zinc-800 p-2 rounded-xl">🌱</span>
                        <div>
                          <h4 className="font-display font-bold text-sm text-charcoal dark:text-white">Organic & Clean Stuffing</h4>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans mt-1">We utilize certified clean filler made 100% from recycled PET water bottles.</p>
                        </div>
                      </div>

                      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-cream/50 dark:border-zinc-800 flex items-start space-x-3 shadow-xs">
                        <span className="text-3xl bg-cream dark:bg-zinc-800 p-2 rounded-xl">🔒</span>
                        <div>
                          <h4 className="font-display font-bold text-sm text-charcoal dark:text-white">Safety-Lock Eyes</h4>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans mt-1">Choking prevention guarantees; all eyes and fittings are chemically safety tested.</p>
                        </div>
                      </div>

                      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-cream/50 dark:border-zinc-800 flex items-start space-x-3 shadow-xs">
                        <span className="text-3xl bg-cream dark:bg-zinc-800 p-2 rounded-xl">📦</span>
                        <div>
                          <h4 className="font-display font-bold text-sm text-charcoal dark:text-white">Keepsake Drawstring Pouch</h4>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans mt-1">Every companion is packed in a signature luxury cream fabric dust bag.</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* New Arrivals Grid */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-end justify-between mb-8 gap-4">
                  <div>
                    <span className="text-xs font-sans font-bold text-brand-blue-dark dark:text-babyblue tracking-wider uppercase">
                      FRESH FROM THE WORKSHOP
                    </span>
                    <h2 className="font-serif font-bold italic text-3xl sm:text-4xl text-charcoal dark:text-white mt-1">
                      New Arrivals
                    </h2>
                  </div>
                  <button
                    id="home-all-arrivals"
                    onClick={() => handleCategorySelectFromHome('All')}
                    className="flex items-center space-x-1 text-sm font-display font-bold text-brand-blue-dark dark:text-babyblue hover:translate-x-1 transition-transform"
                  >
                    <span>See All New Plushies</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {newArrivals.slice(0, 4).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={(p) => handleAddToCart(p, 1)}
                      onAddToWishlist={handleAddToWishlist}
                      isWishlisted={wishlistItems.some((w) => w.id === product.id)}
                      onQuickView={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              </section>

              {/* Customer Reviews Section */}
              <section className="max-w-5xl mx-auto px-4">
                <div className="text-center space-y-2 mb-10">
                  <span className="text-xs font-sans font-bold text-brand-pink-dark tracking-wider uppercase">
                    HAPPY ADOPTIVE PARENTS
                  </span>
                  <h3 className="font-serif font-bold italic text-3xl sm:text-4xl text-charcoal dark:text-white">
                    Stories of Comfort & Joy
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {REVIEWS.slice(0, 3).map((rev) => (
                    <div
                      key={rev.id}
                      className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-cream/50 dark:border-zinc-800 shadow-xs space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex text-yellow-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} size={14} className="fill-current text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-xs font-sans text-zinc-600 dark:text-zinc-300 italic leading-relaxed">
                          "{rev.comment}"
                        </p>
                      </div>

                      <div className="flex items-center space-x-3 border-t border-cream/20 pt-4">
                        <img
                          src={rev.avatar}
                          alt={rev.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border border-cream"
                        />
                        <div>
                          <h4 className="font-display font-bold text-xs text-charcoal dark:text-white">{rev.name}</h4>
                          <p className="text-[9px] font-sans text-zinc-400">Verified Buyer • {rev.productName}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Matchmaker / Gift Ideas Banner Section */}
              <section className="max-w-5xl mx-auto px-4">
                <div className="rounded-3xl bg-gradient-to-tr from-brand-pink-dark via-lavender to-brand-blue-dark p-8 sm:p-10 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
                  
                  <div className="space-y-3 relative z-10">
                    <span className="text-[9px] font-sans font-extrabold bg-white/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Struggling to Choose?
                    </span>
                    <h3 className="font-serif font-bold italic text-2xl sm:text-3xl leading-tight">
                      Find Their Perfect Cuddle Companion
                    </h3>
                    <p className="font-sans text-xs text-white/80 max-w-md">
                      Answer a few simple questions or select a recipient category in our interactive matchmaker to find the ideal organic cotton plush.
                    </p>
                  </div>
                  
                  <button
                    id="home-start-matchmaker"
                    onClick={() => setActiveTab('gift-guide')}
                    className="flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-white text-charcoal hover:bg-cream font-display font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all duration-300 shrink-0"
                  >
                    <span>Launch Gift Finder</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </section>

              {/* Newsletter Club Signup */}
              <section className="max-w-3xl mx-auto px-4 text-center">
                <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-cream/50 dark:border-zinc-800 shadow-xs space-y-4">
                  <span className="text-2xl animate-float block">💌</span>
                  <h3 className="font-serif font-bold italic text-2xl sm:text-3xl text-charcoal dark:text-white">
                    Join the Cuddle Club
                  </h3>
                  <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                    Subscribe to receive secret workshop alerts, rare limited-edition drops, and get <strong className="text-brand-pink-dark">15% off</strong> your first adoption order.
                  </p>

                  <AnimatePresence mode="wait">
                    {!newsletterSubmitted ? (
                      <motion.form
                        key="news-form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleNewsletterSubmit}
                        className="flex flex-col sm:flex-row items-center justify-center max-w-md mx-auto gap-2"
                      >
                        <input
                          type="email"
                          placeholder="Your cozy email address..."
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          required
                          className="w-full sm:flex-grow px-4 py-2.5 text-xs font-sans rounded-full border border-cream dark:border-zinc-800 bg-cream/10 dark:bg-zinc-900 text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-babyblue"
                        />
                        <button
                          id="newsletter-submit-btn"
                          type="submit"
                          className="w-full sm:w-auto px-6 py-2.5 bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white font-display font-bold text-xs rounded-full shadow-xs active:scale-95 transition-all"
                        >
                          Join Club
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="news-success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-xs font-sans font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-center space-x-1.5"
                      >
                        <span>✓ Welcome to the Club! Check your inbox for your 15% discount.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </section>

              {/* Instagram Mock Gallery */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-1 mb-8">
                  <span className="flex items-center justify-center space-x-1.5 text-xs font-sans font-bold text-zinc-400 dark:text-zinc-500 tracking-wider uppercase">
                    <Instagram size={14} />
                    <span>#STUFFTOYSINHUG</span>
                  </span>
                  <h3 className="font-serif font-bold italic text-2xl sm:text-3xl text-charcoal dark:text-white">
                    Our Companions out in the Wild
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {[
                    'https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1534982841079-afde227ada8f?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1556012018-5094e3da95bf?auto=format&fit=crop&q=80&w=300',
                  ].map((url, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-2xl overflow-hidden relative group border border-cream/20 dark:border-zinc-800"
                    >
                      <img
                        src={url}
                        alt="Instagram plush"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-xs font-sans gap-1">
                        <span>❤️ 1.2k Likes</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

            </motion.div>
          )}

          {/* SHOP TAB */}
          {activeTab === 'shop' && (
            <motion.div
              key="shop-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
            >
              {/* Shop Header */}
              <div className="text-center max-w-xl mx-auto mb-6">
                <h1 className="font-serif font-bold italic text-4xl sm:text-5xl text-charcoal dark:text-white">
                  The Cuddle Catalog
                </h1>
                <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-2">
                  All companions are lovingly handmade with double stitch seams, recycled cleaning fillings, and safety-lock embroidery. Find your perfect friend today.
                </p>
              </div>

              {/* Sidebar + Grid row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Filter Sidebar */}
                <aside className="col-span-1 lg:col-span-3 space-y-6 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-cream/50 dark:border-zinc-800 shadow-sm">
                  
                  {/* Category Filter */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-display font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Categories</h3>
                    <div className="space-y-1.5 flex flex-col">
                      {['All', 'Teddy Bears', 'Animal Plushies', 'Fantasy Plushies', 'Baby Plushies', 'Limited Edition'].map((cat) => (
                        <button
                          key={cat}
                          id={`shop-cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => setSelectedCategory(cat)}
                          className={`text-left text-sm font-sans font-semibold py-1 px-2.5 rounded-lg transition-colors ${
                            selectedCategory === cat
                              ? 'bg-cream text-brand-pink-dark dark:bg-zinc-800 dark:text-softpink'
                              : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-charcoal'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pricing slider */}
                  <div className="space-y-3.5 border-t border-cream/30 dark:border-zinc-800 pt-5">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-display font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Max Adoption Fee</h3>
                      <span className="text-xs font-mono font-bold text-charcoal dark:text-white">${priceRange}.00</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={50}
                      step={1}
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full h-1.5 bg-cream dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-pink-dark"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                      <span>$15</span>
                      <span>$50</span>
                    </div>
                  </div>

                  {/* Sort Trigger */}
                  <div className="space-y-2.5 border-t border-cream/30 dark:border-zinc-800 pt-5">
                    <h3 className="text-xs font-display font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Sort By</h3>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full rounded-xl border border-cream dark:border-zinc-700 bg-cream/10 dark:bg-zinc-800 px-3 py-2 text-xs font-sans text-charcoal dark:text-white focus:outline-none"
                    >
                      <option value="default">Default workshop order</option>
                      <option value="price-low">Adoption fee: Low to High</option>
                      <option value="price-high">Adoption fee: High to Low</option>
                      <option value="rating">Adoptive Parent Rating</option>
                    </select>
                  </div>

                  {/* Direct Reset */}
                  <button
                    id="shop-reset-filters"
                    onClick={() => {
                      setSelectedCategory('All');
                      setPriceRange(50);
                      setSortBy('default');
                      setSearchQuery('');
                    }}
                    className="w-full py-2 border border-cream dark:border-zinc-700 hover:bg-cream/20 text-xs font-display font-bold rounded-xl text-zinc-500 dark:text-zinc-300 transition-colors"
                  >
                    Reset Active Filters
                  </button>
                </aside>

                {/* Right Column: Dynamic Listings Grid */}
                <div className="col-span-1 lg:col-span-9 space-y-6">
                  {/* Filter summaries */}
                  <div className="flex flex-wrap items-center justify-between text-xs font-sans text-zinc-500 dark:text-zinc-400 gap-2 bg-cream/20 dark:bg-zinc-900/40 px-4 py-3 rounded-2xl border border-cream/30">
                    <div className="flex items-center space-x-2">
                      <span>Active Scope:</span>
                      <span className="font-bold text-charcoal dark:text-white bg-white dark:bg-zinc-800 px-2.5 py-0.5 rounded-full border border-cream/50">
                        {selectedCategory}
                      </span>
                      {searchQuery && (
                        <span className="font-bold text-charcoal dark:text-white bg-white dark:bg-zinc-800 px-2.5 py-0.5 rounded-full border border-cream/50">
                          Search: "{searchQuery}"
                        </span>
                      )}
                    </div>
                    <div>
                      <span>Showing <strong className="text-charcoal dark:text-white">{sortedProducts.length}</strong> of 12 Companions</span>
                    </div>
                  </div>

                  {sortedProducts.length === 0 ? (
                    <div className="text-center py-16 space-y-4">
                      <span className="text-5xl animate-float block">😢</span>
                      <h3 className="font-display font-extrabold text-xl text-charcoal dark:text-white">No plushies match your search</h3>
                      <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
                        We don't have any companions matching that specific criteria right now, but our workshop is crafting new ones daily! Try relaxing your filters.
                      </p>
                      <button
                        id="shop-clear-all-empty"
                        onClick={() => {
                          setSelectedCategory('All');
                          setPriceRange(50);
                          setSearchQuery('');
                        }}
                        className="px-5 py-2 rounded-full bg-brand-pink-dark text-white font-display font-bold text-xs shadow-sm"
                      >
                        Clear Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sortedProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onAddToCart={(p) => handleAddToCart(p, 1)}
                          onAddToWishlist={handleAddToWishlist}
                          isWishlisted={wishlistItems.some((w) => w.id === product.id)}
                          onQuickView={(p) => setSelectedProduct(p)}
                        />
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* GIFT GUIDE / MATCHMAKER TAB */}
          {activeTab === 'gift-guide' && (
            <motion.div
              key="gift-guide-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              <GiftGuide
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onAddToWishlist={handleAddToWishlist}
                wishlistIds={wishlistItems.map((w) => w.id)}
                onQuickView={setSelectedProduct}
              />
            </motion.div>
          )}

          {/* ABOUT OUR STORY TAB */}
          {activeTab === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              <AboutUs />
            </motion.div>
          )}

          {/* FAQS TAB */}
          {activeTab === 'faqs' && (
            <motion.div
              key="faqs-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              <FAQAccordion />
            </motion.div>
          )}

          {/* CONTACT TAB */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              <ContactForm />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Brand Footer */}
      <footer className="bg-cream/50 dark:bg-zinc-950 border-t border-cream dark:border-zinc-900 pt-16 pb-8 text-xs font-sans text-zinc-500 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-cream/60 dark:border-zinc-900 pb-12 mb-8">
          
          {/* Brand Intro column */}
          <div className="md:col-span-4 space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 cursor-pointer" onClick={() => { setActiveTab('home'); scrollToTop(); }}>
              <div className="w-8 h-8 rounded-full bg-softpink flex items-center justify-center">
                <span>🧸</span>
              </div>
              <span className="font-display font-extrabold text-xl text-charcoal dark:text-white">
                Stuff<span className="text-brand-pink-dark">Toys</span>
              </span>
            </div>
            <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-sm mx-auto md:mx-0">
              Handcrafting premium plushies, teddy bears, and collectible cuddle companions. We prioritize organic materials, secure lock stitching, and clean eco-PET fillings for safe lifelong memories.
            </p>
            <div className="text-[10px] uppercase font-mono tracking-wider font-semibold text-charcoal dark:text-white">
              Hugs You'll Never Outgrow.
            </div>
          </div>

          {/* Quick Sitemap Links */}
          <div className="md:col-span-2 space-y-3 text-center md:text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-charcoal dark:text-zinc-300">Sitemap</h4>
            <ul className="space-y-2 text-[11px] font-semibold">
              {['home', 'shop', 'gift-guide', 'about', 'faqs', 'contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => { setActiveTab(link); scrollToTop(); }}
                    className="hover:text-brand-pink-dark dark:hover:text-softpink transition-colors capitalize text-left"
                  >
                    {link === 'about' ? 'Our Story' : link.replace('-', ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections Sitemap */}
          <div className="md:col-span-3 space-y-3 text-center md:text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-charcoal dark:text-zinc-300">Plush Collections</h4>
            <ul className="space-y-2 text-[11px]">
              {['Teddy Bears', 'Animal Plushies', 'Fantasy Plushies', 'Baby Plushies', 'Limited Edition'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat);
                      setActiveTab('shop');
                      scrollToTop();
                    }}
                    className="hover:text-brand-pink-dark dark:hover:text-softpink transition-colors text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Commitment block */}
          <div className="md:col-span-3 space-y-3 text-center md:text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-charcoal dark:text-zinc-300">Safety & Sustainability</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="flex items-center justify-center md:justify-start space-x-1.5">
                <ShieldCheck size={12} className="text-brand-blue-dark" />
                <span>100% Baby-Safe Certified</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-1.5">
                <Leaf size={12} className="text-emerald-500" />
                <span>Clean-PET Eco Filler</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-1.5">
                <RefreshCw size={12} className="text-amber-500" />
                <span>Hypoallergenic Materials</span>
              </li>
            </ul>
            <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed">
              We certify that every StuffToys companion is crafted under strict ethical workspace and environmental standards.
            </p>
          </div>

        </div>

        {/* Brand Copyright and Social footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 StuffToys Inc. All hugs reserved. Built for modern nurseries & cozy spaces.</p>
          <div className="flex space-x-4">
            <a href="#instagram" className="hover:text-brand-pink-dark transition-colors font-semibold flex items-center space-x-1">
              <Instagram size={12} />
              <span>Instagram</span>
            </a>
            <span className="text-zinc-300 dark:text-zinc-800">|</span>
            <a href="#privacy" className="hover:text-brand-pink-dark transition-colors">Adoption Privacy Policy</a>
            <span className="text-zinc-300 dark:text-zinc-800">|</span>
            <a href="#terms" className="hover:text-brand-pink-dark transition-colors">Terms of Cuddle Service</a>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            id="back-to-top-btn"
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-charcoal dark:bg-zinc-800 hover:bg-brand-pink-dark text-white hover:scale-105 active:scale-90 transition-all duration-300 shadow-md flex items-center justify-center cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart Drawer Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        giftWrapping={giftWrapping}
        setGiftWrapping={setGiftWrapping}
      />

      {/* Wishlist Drawer Panel */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={(p) => handleAddToWishlist(p)}
        onMoveToCart={handleMoveWishlistToCart}
      />

      {/* Product Deep-dive Details Modal (Quick View) */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onAddToWishlist={handleAddToWishlist}
        isWishlisted={selectedProduct ? wishlistItems.some((w) => w.id === selectedProduct.id) : false}
      />

    </div>
  );
}
