import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNotification } from '../context/NotificationContext';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Heart,
  Tag
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    subtotal,
    estimatedTax,
    shippingFee,
    grandTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState('');

  const freeShippingThreshold = 999;
  const progressToFreeShipping = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const amountNeeded = freeShippingThreshold - subtotal;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'LITERARY10') {
      const discount = Math.round(subtotal * 0.1);
      setPromoDiscount(discount);
      setAppliedPromo('LITERARY10 (10% Curation Discount)');
      showToast('Promotion Applied', '10% discount has been applied to your subtotal.', 'brass');
      setPromoCode('');
    } else {
      showToast('Invalid Code', 'Try using promo code "LITERARY10" for demo.', 'info');
    }
  };

  const finalGrandTotal = Math.max(0, grandTotal - promoDiscount);

  if (cart.length === 0) {
    return (
      <div className="bg-paper min-h-screen">
        <div className="border-b border-warm-parchment bg-paper-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-warm-parchment/60 flex items-center justify-center mx-auto mb-6 text-ink-muted">
            <ShoppingBag className="w-10 h-10 opacity-40 text-forest" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-ink mb-2">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed font-sans max-w-md mx-auto mb-8">
            You haven’t selected any items yet. Explore our 5,000 cataloged books, educational 
            resources, fine writing stationery, or professional art materials.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/explore"
              className="px-8 py-3 bg-ink text-paper rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-forest transition-colors shadow-sm"
            >
              Explore Full Catalog
            </Link>
            <Link
              to="/wishlist"
              className="px-6 py-3 bg-paper border border-warm-parchment text-ink rounded font-serif text-xs font-semibold hover:bg-warm-parchment/60 transition-colors"
            >
              View Saved Wishlist
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 mb-8 border-b border-warm-parchment">
          <div>
            <span className="editorial-tag text-forest block mb-1">Archival Dispatch</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Shopping Bag &amp; Order Staging
            </h1>
          </div>
          <span className="text-xs text-ink-muted font-sans mt-2 sm:mt-0">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your curation bag
          </span>
        </div>

        {/* Free Shipping Progress Ribbon */}
        <div className="p-4 rounded bg-paper-warm/50 border border-warm-parchment mb-8">
          <div className="flex items-center justify-between text-xs font-sans mb-1.5">
            <span className="text-ink font-semibold">
              {amountNeeded > 0
                ? `Add ₹${amountNeeded.toLocaleString('en-IN')} more to qualify for Complimentary Archival Dispatch`
                : '🎉 You have unlocked Complimentary Archival Dispatch across India!'}
            </span>
            <span className="text-brass-dark font-bold">{progressToFreeShipping}%</span>
          </div>
          <div className="w-full h-2 bg-warm-parchment rounded-full overflow-hidden">
            <div
              className="h-full bg-forest transition-all duration-300"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Cart Items Table / List (Col 1-8) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded border border-warm-parchment bg-paper-light overflow-hidden shadow-sm">
              <div className="hidden sm:grid grid-cols-12 gap-4 p-4 text-xs font-serif font-bold text-ink-muted border-b border-warm-parchment bg-paper">
                <span className="col-span-6">Curated Item</span>
                <span className="col-span-2 text-center">Unit Price</span>
                <span className="col-span-2 text-center">Quantity</span>
                <span className="col-span-2 text-right">Subtotal</span>
              </div>

              <div className="divide-y divide-warm-parchment">
                {cart.map((item) => (
                  <div key={item.product.id} className="p-4 sm:grid sm:grid-cols-12 gap-4 items-center">
                    {/* Item details */}
                    <div className="sm:col-span-6 flex gap-3.5 mb-3 sm:mb-0">
                      <Link
                        to={`/product/${item.product.id}`}
                        className="w-16 h-20 rounded bg-paper overflow-hidden border border-warm-parchment flex-shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-sans text-forest font-semibold uppercase tracking-wider block">
                          {item.product.brandName}
                        </span>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-serif text-sm font-bold text-ink hover:text-forest line-clamp-2 leading-snug"
                        >
                          {item.product.name}
                        </Link>
                        <span className="text-xs text-ink-muted block mt-1">
                          {item.product.subcategory}
                        </span>

                        <div className="flex items-center gap-3 mt-2 sm:hidden">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-xs text-terracotta hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Unit Price */}
                    <div className="sm:col-span-2 text-left sm:text-center text-xs font-serif font-semibold text-ink-muted mb-2 sm:mb-0">
                      <span className="sm:hidden font-sans text-ink-muted mr-2">Price:</span>
                      ₹{item.product.price.toLocaleString('en-IN')}
                    </div>

                    {/* Quantity Selector */}
                    <div className="sm:col-span-2 flex items-center justify-start sm:justify-center mb-2 sm:mb-0">
                      <div className="flex items-center border border-warm-parchment rounded bg-paper">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs text-ink-muted hover:text-ink font-bold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold text-ink">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs text-ink-muted hover:text-ink font-bold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Subtotal & Actions */}
                    <div className="sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between">
                      <span className="font-serif text-sm font-bold text-ink">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.product)}
                          className={`p-1 rounded text-xs transition-colors ${
                            isInWishlist(item.product.id)
                              ? 'text-terracotta'
                              : 'text-ink-muted hover:text-terracotta'
                          }`}
                          title="Save to Wishlist"
                        >
                          <Heart className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="hidden sm:block text-ink-muted hover:text-terracotta transition-colors p-1"
                          title="Remove from Bag"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Clear Cart & Continue Shopping Strip */}
            <div className="flex items-center justify-between pt-2">
              <Link
                to="/explore"
                className="text-xs font-serif font-bold text-forest hover:text-brass flex items-center gap-1"
              >
                &larr; Continue Exploring Curations
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-ink-muted hover:text-terracotta transition-colors"
              >
                Empty Entire Bag
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary & Checkout Box (Col 9-12) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded bg-paper-light border border-warm-parchment shadow-book space-y-5">
              <h3 className="font-serif text-lg font-bold text-ink pb-3 border-b border-warm-parchment">
                Order Summary
              </h3>

              {/* Cost breakdown */}
              <div className="space-y-2 text-xs font-sans text-ink">
                <div className="flex justify-between text-ink-muted">
                  <span>Bag Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-ink">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-ink-muted">
                  <span>Estimated Tax (5% GST Avg)</span>
                  <span className="font-semibold text-ink">₹{estimatedTax.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-ink-muted">
                  <span>Archival Buffer Dispatch</span>
                  <span className="font-semibold text-ink">
                    {shippingFee === 0 ? (
                      <span className="text-forest font-bold">Complimentary</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>

                {promoDiscount > 0 && (
                  <div className="flex justify-between text-forest font-semibold pt-1">
                    <span>{appliedPromo}</span>
                    <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-base font-bold text-ink pt-3 border-t border-warm-parchment">
                  <span className="font-serif">Grand Estimated Total</span>
                  <span className="font-serif text-lg text-forest">
                    ₹{finalGrandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <label className="text-[11px] font-sans text-ink-muted block mb-1">
                  Promotional Coupon Code (Use &ldquo;LITERARY10&rdquo;):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter coupon..."
                    className="flex-1 px-3 py-1.5 text-xs bg-paper border border-warm-parchment rounded text-ink uppercase focus:outline-none focus:border-forest"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-ink text-paper rounded text-xs font-semibold hover:bg-forest transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </form>

              {/* Checkout Button */}
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-3.5 bg-ink text-paper rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-forest transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4 text-brass" />
              </button>

              <div className="pt-2 text-[11px] text-ink-muted space-y-1.5 text-center">
                <p className="flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-forest" /> 256-Bit SSL Encrypted Verification
                </p>
                <p>Complimentary Replacement Guarantee Included</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
