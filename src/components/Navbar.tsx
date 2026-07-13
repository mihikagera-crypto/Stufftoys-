import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Heart, Menu, X, Sun, Moon, Gift } from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  setSearchQuery,
  isDarkMode,
  setIsDarkMode,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'gift-guide', label: 'Gift Guide' },
    { id: 'about', label: 'Our Story' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-colors duration-300 shadow-sm bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-cream/40 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo */}
          <div 
            className="flex items-center space-x-2.5 cursor-pointer group"
            onClick={() => setActiveTab('home')}
            id="nav-logo"
          >
            <div className="w-9 h-9 rounded-full bg-softpink/60 dark:bg-pink-950/40 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <span className="text-lg animate-float">🧸</span>
            </div>
            <div>
              <span className="font-serif font-bold text-2xl tracking-tighter text-charcoal dark:text-white flex items-center">
                StuffToys<span className="text-brand-pink-dark">.</span>
              </span>
              <p className="text-[7.5px] font-sans text-[#333333]/60 dark:text-zinc-400 tracking-[0.25em] uppercase font-bold">
                HUG DESIGN MEADOWS
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-1 lg:space-x-1.5">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => setActiveTab(link.id)}
                  className={`relative px-4 py-2 rounded-full font-sans font-bold text-[11px] uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'text-brand-pink-dark dark:text-softpink'
                      : 'text-[#333333]/70 dark:text-zinc-300 hover:text-charcoal dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-1 left-4 right-4 h-0.5 bg-brand-pink-dark dark:bg-softpink rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Search, Actions & Icons */}
          <div className="flex items-center space-x-3">
            
            {/* Search Bar */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {(isSearchExpanded || searchQuery) && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 180, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    placeholder="Search plushies..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (activeTab !== 'shop') setActiveTab('shop');
                    }}
                    className="mr-2 px-3 py-1.5 text-xs font-sans rounded-full border border-cream dark:border-zinc-700 bg-cream/30 dark:bg-zinc-800 text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-babyblue"
                  />
                )}
              </AnimatePresence>
              <button
                id="navbar-search-btn"
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                className="p-2 rounded-full hover:bg-cream dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-300"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-cream dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-300"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>

            {/* Wishlist */}
            <button
              id="navbar-wishlist-btn"
              onClick={onOpenWishlist}
              className="p-2 rounded-full hover:bg-cream dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-300 relative"
              aria-label="Favorites"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-pink-dark text-white text-[10px] w-5 h-5 font-semibold rounded-full flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              id="navbar-cart-btn"
              onClick={onOpenCart}
              className="p-2.5 rounded-full bg-cream dark:bg-zinc-800 text-charcoal dark:text-white hover:scale-105 transition-transform duration-300 relative flex items-center justify-center"
              aria-label="Cart"
            >
              <ShoppingBag size={18} className="text-brand-blue-dark dark:text-babyblue" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-babyblue text-charcoal text-[10px] w-5 h-5 font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="navbar-mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-cream dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-zinc-900 border-t border-cream dark:border-zinc-800"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    id={`mobile-nav-${link.id}`}
                    onClick={() => {
                      setActiveTab(link.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2.5 rounded-xl font-display font-semibold text-base transition-colors ${
                      isActive
                        ? 'bg-cream text-brand-pink-dark dark:bg-zinc-800 dark:text-softpink'
                        : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
