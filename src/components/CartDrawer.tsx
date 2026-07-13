import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Gift, ArrowRight, ArrowLeft, Check, Sparkles, CreditCard, Lock, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  giftWrapping: boolean;
  setGiftWrapping: (wrap: boolean) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  giftWrapping,
  setGiftWrapping,
}: CartDrawerProps) {
  
  // Checkout Wizard steps: 'cart' | 'shipping' | 'payment' | 'success'
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'payment' | 'success'>('cart');
  
  // Checkout Form states
  const [shippingName, setShippingName] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Validations
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  // Calculators
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const giftWrappingFee = giftWrapping ? 4.99 : 0.00;
  const shippingFee = itemsSubtotal > 50 || itemsSubtotal === 0 ? 0.00 : 5.99;
  const orderTotal = itemsSubtotal + giftWrappingFee + shippingFee;

  const handleNextToShipping = () => {
    if (cartItems.length === 0) return;
    setCheckoutStep('shipping');
  };

  const handleValidateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!shippingName.trim()) newErrors.name = 'Full name is required';
    if (!shippingEmail.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(shippingEmail)) {
      newErrors.email = 'Invalid email format';
    }
    if (!shippingAddress.trim()) newErrors.address = 'Street address is required';
    if (!shippingCity.trim()) newErrors.city = 'City is required';
    if (!shippingZip.trim()) {
      newErrors.zip = 'ZIP code is required';
    } else if (!/^\d{5}(-\d{4})?$/.test(shippingZip)) {
      newErrors.zip = 'ZIP must be 5 digits (e.g. 12345)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setCheckoutStep('payment');
    }
  };

  const handleValidatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!cardName.trim()) newErrors.cardName = 'Name on card is required';
    if (!cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(cardNumber.replace(/\s+/g, ''))) {
      newErrors.cardNumber = 'Must be a 16-digit card number';
    }
    if (!cardExpiry.trim()) {
      newErrors.cardExpiry = 'Expiry is required';
    } else if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
      newErrors.cardExpiry = 'Format MM/YY required';
    }
    if (!cardCvv.trim()) {
      newErrors.cardCvv = 'CVV is required';
    } else if (!/^\d{3}$/.test(cardCvv)) {
      newErrors.cardCvv = 'Must be 3 digits';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setCheckoutStep('success');
    }
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    onClearCart();
    // clear fields
    setShippingName('');
    setShippingEmail('');
    setShippingAddress('');
    setShippingCity('');
    setShippingZip('');
    setCardName('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setGiftWrapping(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-backdrop">
        {/* Gray overlay backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (checkoutStep !== 'success') onClose();
          }}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs"
        />

        {/* Sliding Panel Content */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="w-screen max-w-md bg-white dark:bg-zinc-900 shadow-2xl flex flex-col justify-between"
            id="cart-panel-wrapper"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-cream/50 dark:border-zinc-800 flex items-center justify-between bg-cream/10 dark:bg-zinc-950/20">
              <div className="flex items-center space-x-2">
                <ShoppingBag size={20} className="text-brand-pink-dark dark:text-softpink" />
                <h2 className="font-display font-extrabold text-xl text-charcoal dark:text-white">
                  {checkoutStep === 'cart' && 'Your Cuddle Bag'}
                  {checkoutStep === 'shipping' && 'Adoption Delivery'}
                  {checkoutStep === 'payment' && 'Secure Checkin'}
                  {checkoutStep === 'success' && 'Companion Adopted!'}
                </h2>
              </div>
              {checkoutStep !== 'success' && (
                <button
                  id="cart-drawer-close"
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-cream dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Main Scrollable Body */}
            <div className="flex-grow p-6 overflow-y-auto">
              
              {/* CART REVIEWS STEP */}
              {checkoutStep === 'cart' && (
                <div className="space-y-6">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <span className="text-5xl animate-float block">🥺</span>
                      <h3 className="font-display font-bold text-lg text-charcoal dark:text-white">Your bag is empty</h3>
                      <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 max-w-[200px] mx-auto">
                        There are so many lonely plushies waiting for a warm forever home!
                      </p>
                      <button
                        id="cart-empty-shop"
                        onClick={onClose}
                        className="mt-2 text-xs font-display font-bold text-brand-pink-dark hover:underline"
                      >
                        Start Adopting Plushies →
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Cart Items List */}
                      <div className="space-y-4">
                        {cartItems.map((item) => (
                          <div
                            key={item.product.id}
                            id={`cart-item-${item.product.id}`}
                            className="flex items-center space-x-3 p-3 rounded-2xl border border-cream/40 dark:border-zinc-800 bg-cream/5 dark:bg-zinc-950/10 hover:border-cream/80 transition-colors"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-16 h-16 rounded-xl object-cover"
                            />
                            <div className="flex-grow">
                              <h4 className="font-display font-bold text-sm text-charcoal dark:text-white line-clamp-1">
                                {item.product.name}
                              </h4>
                              <p className="text-[10px] font-sans text-brand-blue-dark dark:text-babyblue font-semibold">
                                {item.product.category}
                              </p>
                              <p className="font-display font-black text-sm text-charcoal dark:text-zinc-300 mt-1">
                                ${item.product.price.toFixed(2)}
                              </p>
                            </div>

                            {/* Quantity Incrementor */}
                            <div className="flex flex-col items-center space-y-1">
                              <div className="flex items-center border border-cream dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-full py-0.5 px-1 scale-90">
                                <button
                                  id={`cart-decrement-${item.product.id}`}
                                  onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                                  className="w-6 h-6 rounded-full hover:bg-cream dark:hover:bg-zinc-700 text-xs font-bold text-charcoal dark:text-white"
                                >
                                  -
                                </button>
                                <span className="w-6 text-center text-xs font-sans font-bold text-charcoal dark:text-white">
                                  {item.quantity}
                                </span>
                                <button
                                  id={`cart-increment-${item.product.id}`}
                                  onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                                  className="w-6 h-6 rounded-full hover:bg-cream dark:hover:bg-zinc-700 text-xs font-bold text-charcoal dark:text-white"
                                >
                                  +
                                </button>
                              </div>
                              
                              <button
                                id={`cart-remove-${item.product.id}`}
                                onClick={() => onRemoveItem(item.product.id)}
                                className="text-[10px] font-sans text-zinc-400 hover:text-red-500 flex items-center space-x-1 transition-colors"
                              >
                                <Trash2 size={10} />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Gift Wrap Offer */}
                      <div className="p-4 rounded-2xl bg-pastel-pink-light/40 dark:bg-pink-950/10 border border-pink-100/40 dark:border-pink-900/30 flex items-start space-x-3 mt-4">
                        <div className="p-2 rounded-full bg-softpink/20 dark:bg-pink-900/40 text-brand-pink-dark">
                          <Gift size={18} className="animate-float" />
                        </div>
                        <div className="flex-grow">
                          <h4 className="font-display font-bold text-xs text-charcoal dark:text-white">
                            Send as a Luxurious Gift?
                          </h4>
                          <p className="text-[10px] font-sans text-zinc-500 dark:text-zinc-400 leading-relaxed mt-0.5">
                            We will wrap your plushie in our signature luxury drawstring pouch and include a printed custom greeting card. Only <strong className="text-brand-pink-dark">$4.99</strong>!
                          </p>
                          <label className="mt-2.5 flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={giftWrapping}
                              onChange={(e) => setGiftWrapping(e.target.checked)}
                              className="rounded border-softpink text-brand-pink-dark focus:ring-brand-pink-dark w-4 h-4"
                            />
                            <span className="text-[11px] font-sans font-bold text-charcoal dark:text-zinc-300">
                              Yes, add premium gift wrap
                            </span>
                          </label>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* SHIPPING INFORMATION FORM STEP */}
              {checkoutStep === 'shipping' && (
                <form id="shipping-form" onSubmit={handleValidateShipping} className="space-y-4">
                  <h3 className="font-display font-bold text-sm text-charcoal dark:text-white mb-2">Delivery Details</h3>
                  
                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Adoptive Parent's Name</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.name ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Email Address (For Adoption Papers)</label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={shippingEmail}
                      onChange={(e) => setShippingEmail(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.email ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Street Address</label>
                    <input
                      type="text"
                      placeholder="123 Cozy Lane"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.address ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.address && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">City</label>
                      <input
                        type="text"
                        placeholder="Hometown"
                        value={shippingCity}
                        onChange={(e) => setShippingCity(e.target.value)}
                        className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                          errors.city ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                        }`}
                      />
                      {errors.city && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">ZIP Code</label>
                      <input
                        type="text"
                        placeholder="12345"
                        value={shippingZip}
                        onChange={(e) => setShippingZip(e.target.value)}
                        maxLength={5}
                        className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                          errors.zip ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                        }`}
                      />
                      {errors.zip && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.zip}</p>}
                    </div>
                  </div>

                  <div className="p-3 bg-pastel-blue-light/40 dark:bg-blue-950/10 rounded-xl border border-blue-100/30 flex items-center space-x-2 mt-4">
                    <Truck size={14} className="text-brand-blue-dark" />
                    <span className="text-[11px] font-sans text-zinc-500 dark:text-zinc-400 leading-tight">
                      Free shipping available on all orders over $50!
                    </span>
                  </div>

                  <button type="submit" className="hidden" id="submit-shipping-trigger" />
                </form>
              )}

              {/* PAYMENT SIMULATION STEP */}
              {checkoutStep === 'payment' && (
                <form id="payment-form" onSubmit={handleValidatePayment} className="space-y-4">
                  <div className="p-3 rounded-2xl bg-zinc-900 text-white flex justify-between items-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-pink-dark/10 blur-xl" />
                    <div>
                      <h4 className="font-display font-extrabold text-sm tracking-widest text-babyblue">StuffToys Club</h4>
                      <p className="text-[10px] font-mono mt-1 text-zinc-400">Adoptive Parent Access Card</p>
                      <p className="text-xs font-mono mt-4">
                        {cardNumber ? cardNumber.replace(/(\d{4})/g, '$1 ') : '•••• •••• •••• ••••'}
                      </p>
                      <div className="flex gap-4 mt-2">
                        <div>
                          <p className="text-[7px] uppercase font-mono text-zinc-500">Holder</p>
                          <p className="text-[9px] font-mono font-semibold uppercase">{cardName || 'Jane Doe'}</p>
                        </div>
                        <div>
                          <p className="text-[7px] uppercase font-mono text-zinc-500">Expires</p>
                          <p className="text-[9px] font-mono font-semibold">{cardExpiry || 'MM/YY'}</p>
                        </div>
                      </div>
                    </div>
                    <CreditCard size={32} className="text-zinc-700" />
                  </div>

                  <h3 className="font-display font-bold text-sm text-charcoal dark:text-white mt-4">Adoption Contribution</h3>
                  
                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Name on Card</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.cardName ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.cardName && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.cardName}</p>}
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234567812345678"
                      maxLength={16}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                      className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                        errors.cardNumber ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                      }`}
                    />
                    {errors.cardNumber && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                          errors.cardExpiry ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                        }`}
                      />
                      {errors.cardExpiry && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.cardExpiry}</p>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">CVV</label>
                      <input
                        type="password"
                        placeholder="123"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        className={`mt-1.5 w-full rounded-xl border px-3 py-2 text-sm font-sans focus:outline-none focus:ring-2 bg-cream/10 dark:bg-zinc-800 text-charcoal dark:text-white ${
                          errors.cardCvv ? 'border-red-400 focus:ring-red-300' : 'border-cream dark:border-zinc-700 focus:ring-babyblue'
                        }`}
                      />
                      {errors.cardCvv && <p className="text-[10px] text-red-500 font-sans mt-1">{errors.cardCvv}</p>}
                    </div>
                  </div>

                  <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl flex items-center space-x-2 text-[10px] font-sans text-zinc-500 dark:text-zinc-400 border border-zinc-100">
                    <Lock size={12} className="text-emerald-500" />
                    <span>Your transactions are secured with military-grade 256-bit encryption.</span>
                  </div>

                  <button type="submit" className="hidden" id="submit-payment-trigger" />
                </form>
              )}

              {/* SUCCESS / CELEBRATION ADOPTION STEP */}
              {checkoutStep === 'success' && (
                <div className="text-center py-8 space-y-5">
                  {/* Confetti element */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                    className="w-24 h-24 rounded-full bg-softpink/30 mx-auto flex items-center justify-center text-5xl relative"
                  >
                    <span className="animate-float">🐨</span>
                    <Sparkles className="absolute -top-1 -right-1 text-yellow-400 animate-pulse" size={24} />
                    <Sparkles className="absolute -bottom-1 -left-1 text-brand-pink-dark animate-pulse" size={20} />
                  </motion.div>

                  <div className="space-y-2">
                    <h3 className="font-display font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-brand-pink-dark via-lavender to-brand-blue-dark">
                      Congratulations!
                    </h3>
                    <p className="text-sm font-sans font-bold text-charcoal dark:text-white">
                      Your new plushie companion is officially adopted!
                    </p>
                    <p className="text-xs font-sans text-zinc-500 dark:text-zinc-400 px-4 leading-relaxed">
                      We have sent the formal adoption certificate, tracking papers, and care checklist to <strong className="text-charcoal dark:text-zinc-300">{shippingEmail}</strong>.
                    </p>
                  </div>

                  {/* Order Details Receipt */}
                  <div className="bg-cream/40 dark:bg-zinc-800/40 p-4 rounded-2xl border border-cream/50 text-left space-y-2">
                    <div className="flex justify-between text-xs font-mono text-zinc-500 border-b border-cream/40 pb-2">
                      <span>Order Reference:</span>
                      <span className="font-bold text-charcoal dark:text-white">#ST-93729</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono text-zinc-500">
                      <span>Adopter:</span>
                      <span className="font-bold text-charcoal dark:text-white">{shippingName}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono text-zinc-500">
                      <span>Destination:</span>
                      <span className="font-bold text-charcoal dark:text-white line-clamp-1">{shippingCity}, {shippingZip}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono text-zinc-500 pt-1">
                      <span>Estimated Arrival:</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">3-5 Business Days</span>
                    </div>
                  </div>

                  <p className="text-[10px] font-sans text-zinc-400 dark:text-zinc-500">
                    Thank you for adopting with StuffToys. Hugs are on the way!
                  </p>
                </div>
              )}

            </div>

            {/* Bottom Checkout Action Panel */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-cream/50 dark:border-zinc-800 bg-cream/5 dark:bg-zinc-950/20 space-y-4">
                
                {/* Breakup pricing table (except in success screen) */}
                {checkoutStep !== 'success' && (
                  <div className="space-y-1.5 text-xs font-sans">
                    <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                      <span>Subtotal</span>
                      <span className="font-semibold text-charcoal dark:text-white">${itemsSubtotal.toFixed(2)}</span>
                    </div>
                    {giftWrapping && (
                      <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                        <span>Signature Gift Wrap</span>
                        <span className="font-semibold text-charcoal dark:text-white">${giftWrappingFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                      <span>Cozy Courier Shipping</span>
                      <span className="font-semibold text-charcoal dark:text-white">
                        {shippingFee === 0 ? <span className="text-emerald-600 font-bold uppercase text-[10px]">Free Shipping</span> : `$${shippingFee.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-display font-extrabold text-charcoal dark:text-white pt-2 border-t border-cream/30 dark:border-zinc-800">
                      <span>Adoption Total</span>
                      <span className="text-base">${orderTotal.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                {/* Main Step Buttons */}
                <div>
                  {checkoutStep === 'cart' && (
                    <button
                      id="cart-next-shipping"
                      onClick={handleNextToShipping}
                      disabled={cartItems.length === 0}
                      className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-full bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white font-display font-bold text-sm shadow-md transition-all active:scale-95 duration-300 disabled:opacity-50"
                    >
                      <span>Proceed to Delivery</span>
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {checkoutStep === 'shipping' && (
                    <div className="flex space-x-3">
                      <button
                        id="shipping-back"
                        onClick={() => setCheckoutStep('cart')}
                        className="p-3 rounded-full border border-cream dark:border-zinc-700 text-zinc-500 bg-white dark:bg-zinc-800"
                        type="button"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        id="shipping-next-payment"
                        onClick={() => document.getElementById('submit-shipping-trigger')?.click()}
                        className="flex-grow flex items-center justify-center space-x-2 py-3.5 rounded-full bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white font-display font-bold text-sm shadow-md transition-all active:scale-95 duration-300"
                        type="button"
                      >
                        <span>Go to Secure Payment</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  )}

                  {checkoutStep === 'payment' && (
                    <div className="flex space-x-3">
                      <button
                        id="payment-back"
                        onClick={() => setCheckoutStep('shipping')}
                        className="p-3 rounded-full border border-cream dark:border-zinc-700 text-zinc-500 bg-white dark:bg-zinc-800"
                        type="button"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        id="payment-submit"
                        onClick={() => document.getElementById('submit-payment-trigger')?.click()}
                        className="flex-grow flex items-center justify-center space-x-2 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm shadow-md transition-all active:scale-95 duration-300"
                        type="button"
                      >
                        <span>Finalize Adoption</span>
                        <Check size={14} />
                      </button>
                    </div>
                  )}

                  {checkoutStep === 'success' && (
                    <button
                      id="cart-success-close"
                      onClick={resetCheckout}
                      className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-full bg-brand-blue-dark hover:bg-brand-blue-dark/95 text-white font-display font-bold text-sm shadow-md transition-all active:scale-95 duration-300"
                    >
                      <span>Adopt More Plushies</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
