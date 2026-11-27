import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    subtotal,
    shippingFee,
    grandTotal,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const navigate = useNavigate();

  const freeShippingThreshold = 999;
  const progressToFreeShipping = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const amountNeeded = freeShippingThreshold - subtotal;

  const handleProceedToCheckout = () => {
    closeCartDrawer();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative w-full max-w-md bg-paper h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden border-l border-warm-parchment"
          >
            {/* Header */}
            <div className="p-5 border-b border-warm-parchment bg-paper-light flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brass" />
                <h3 className="font-serif text-lg font-bold text-ink">
                  Shopping Bag
                </h3>
                <span className="text-xs bg-warm-parchment px-2 py-0.5 rounded-full font-sans font-semibold text-ink-muted">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                onClick={closeCartDrawer}
                className="p-1 rounded text-ink-muted hover:text-ink hover:bg-warm-parchment transition-colors"
                aria-label="Close cart drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Ribbon */}
            <div className="px-5 py-3 bg-paper-warm/40 border-b border-warm-parchment">
              <div className="flex items-center justify-between text-xs font-sans mb-1.5">
                <span className="text-ink font-medium">
                  {amountNeeded > 0
                    ? `Add ₹${amountNeeded.toLocaleString('en-IN')} more for Complimentary Dispatch`
                    : '🎉 You have unlocked Complimentary Archival Dispatch!'}
                </span>
                <span className="text-brass-dark font-bold">{progressToFreeShipping}%</span>
              </div>
              <div className="w-full h-1.5 bg-warm-parchment rounded-full overflow-hidden">
                <div
                  className="h-full bg-forest transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-5 divide-y divide-warm-parchment/60">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-warm-parchment/60 flex items-center justify-center mb-4 text-ink-muted">
                    <ShoppingBag className="w-8 h-8 opacity-40" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-ink mb-1">
                    Your Bag is Currently Empty
                  </h4>
                  <p className="text-xs text-ink-muted max-w-xs mb-6">
                    Discover fine literature, academic materials, executive stationery, or fine art supplies.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCartDrawer();
                      navigate('/explore');
                    }}
                    className="px-6 py-2.5 bg-ink text-paper rounded text-xs font-semibold hover:bg-forest transition-colors shadow-sm"
                  >
                    Explore Curated Collections
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="pt-4 first:pt-0 flex gap-3">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={closeCartDrawer}
                        className="w-16 h-20 bg-paper-light rounded overflow-hidden border border-warm-parchment flex-shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.product.id}`}
                              onClick={closeCartDrawer}
                              className="font-serif text-xs font-bold text-ink hover:text-forest line-clamp-1"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-ink-muted hover:text-terracotta transition-colors p-0.5"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[11px] text-ink-muted block mt-0.5">
                            {item.product.brandName} &bull; {item.product.categoryName}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity control */}
                          <div className="flex items-center border border-warm-parchment rounded bg-paper-light">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs text-ink-muted hover:text-ink"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs text-ink-muted hover:text-ink"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Item price */}
                          <span className="font-serif text-sm font-bold text-ink">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 bg-paper-light border-t border-warm-parchment space-y-3">
                <div className="space-y-1.5 text-xs font-sans">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span className="font-semibold text-ink">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>Estimated Shipping</span>
                    <span className="font-semibold text-ink">
                      {shippingFee === 0 ? (
                        <span className="text-forest font-bold">Complimentary</span>
                      ) : (
                        `₹${shippingFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-ink pt-2 border-t border-warm-parchment">
                    <span className="font-serif">Estimated Total</span>
                    <span className="font-serif text-base text-forest">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="w-full py-3 bg-ink text-paper rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-forest transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  Proceed to Secure Checkout <ArrowRight className="w-4 h-4 text-brass" />
                </button>

                <div className="flex items-center justify-between pt-1">
                  <Link
                    to="/cart"
                    onClick={closeCartDrawer}
                    className="text-xs text-forest hover:text-brass font-medium"
                  >
                    View Full Cart Page
                  </Link>
                  <span className="text-[11px] text-ink-muted flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-brass" /> 256-bit Encrypted
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
