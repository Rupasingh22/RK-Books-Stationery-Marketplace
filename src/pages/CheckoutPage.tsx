import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useCart } from '../context/CartContext';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Truck,
  CreditCard,
  QrCode,
  DollarSign,
  ArrowRight,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, shippingFee, estimatedTax, grandTotal, clearCart } = useCart();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    pincode: '',
    deliveryNotes: '',
  });

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card'>('upi');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);

  const expressFee = shippingMethod === 'express' ? 149 : 0;
  const finalPayable = grandTotal + expressFee;

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid Email is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = '10-digit mobile number required';
    if (!formData.address.trim()) errs.address = 'Street address is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    if (!formData.state.trim()) errs.state = 'State is required';
    if (!formData.pincode.trim() || formData.pincode.length < 6) errs.pincode = '6-digit PIN code required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const orderId = `RK-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedOrder({
        orderId,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
        items: [...cart],
        amount: finalPayable,
        address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        customerName: formData.fullName,
        email: formData.email,
        paymentMethod: paymentMethod.toUpperCase(),
      });
      clearCart();
    }, 1200);
  };

  if (cart.length === 0 && !confirmedOrder) {
    return (
      <div className="bg-paper min-h-screen">
        <div className="border-b border-warm-parchment bg-paper-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'Checkout' }]} />
          </div>
        </div>

        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-12 h-12 text-ink-muted/40 mx-auto mb-4" />
          <h2 className="font-serif text-2xl font-bold text-ink mb-2">No Items in Bag</h2>
          <p className="text-xs text-ink-muted mb-6">
            Please add books or stationery items to your bag before proceeding to checkout.
          </p>
          <Link
            to="/explore"
            className="px-6 py-2.5 bg-ink text-paper rounded text-xs font-semibold hover:bg-forest"
          >
            Explore Master Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Shopping Bag', link: '/cart' },
              { label: 'Secure Checkout' },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header */}
        <div className="pb-6 mb-8 border-b border-warm-parchment flex items-center justify-between">
          <div>
            <span className="editorial-tag text-forest block mb-1">
              Encrypted Checkout Protocol
            </span>
            <h1 className="font-serif text-3xl font-bold text-ink">
              Archival Dispatch &amp; Checkout
            </h1>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-forest font-semibold bg-forest/10 px-3 py-1 rounded">
            <Lock className="w-3.5 h-3.5" /> Frontend Demo Checkout
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Checkout Forms (Col 1-7) */}
          <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Shipping Address */}
            <div className="p-6 rounded bg-paper-light border border-warm-parchment space-y-4">
              <h3 className="font-serif text-base font-bold text-ink pb-2 border-b border-warm-parchment flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink text-paper text-xs flex items-center justify-center font-sans">
                  1
                </span>
                Recipient &amp; Delivery Destination
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="sm:col-span-2">
                  <label className="block text-ink font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Dr. Alistair Vance / Ananya Sen"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.fullName ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.fullName && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.fullName}</span>}
                </div>

                <div>
                  <label className="block text-ink font-semibold mb-1">Email Address (For Invoicing) *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="recipient@example.com"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.email ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.email && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.email}</span>}
                </div>

                <div>
                  <label className="block text-ink font-semibold mb-1">Phone Number (For Courier) *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 9811000000"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.phone ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.phone && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.phone}</span>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-ink font-semibold mb-1">Street Address / Suite / Residence *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Flat / House No., Street, Literary Avenue"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.address ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.address && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.address}</span>}
                </div>

                <div>
                  <label className="block text-ink font-semibold mb-1">City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. New Delhi / Mumbai / Kolkata"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.city ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.city && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.city}</span>}
                </div>

                <div>
                  <label className="block text-ink font-semibold mb-1">State / Province *</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="e.g. Delhi / Maharashtra / West Bengal"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.state ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.state && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.state}</span>}
                </div>

                <div>
                  <label className="block text-ink font-semibold mb-1">PIN / Postal Code *</label>
                  <input
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 110001"
                    className={`w-full p-2.5 rounded bg-paper border ${
                      errors.pincode ? 'border-terracotta' : 'border-warm-parchment'
                    } text-ink focus:outline-none focus:border-forest`}
                  />
                  {errors.pincode && <span className="text-[10px] text-terracotta mt-0.5 block">{errors.pincode}</span>}
                </div>

                <div>
                  <label className="block text-ink font-semibold mb-1">Special Packaging Instructions (Optional)</label>
                  <input
                    type="text"
                    value={formData.deliveryNotes}
                    onChange={(e) => setFormData({ ...formData, deliveryNotes: e.target.value })}
                    placeholder="e.g. Leave with building security / extra corner guard"
                    className="w-full p-2.5 rounded bg-paper border border-warm-parchment text-ink focus:outline-none focus:border-forest"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Method */}
            <div className="p-6 rounded bg-paper-light border border-warm-parchment space-y-4">
              <h3 className="font-serif text-base font-bold text-ink pb-2 border-b border-warm-parchment flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink text-paper text-xs flex items-center justify-center font-sans">
                  2
                </span>
                Dispatch Speed &amp; Packaging
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                <label
                  onClick={() => setShippingMethod('standard')}
                  className={`p-3.5 rounded border cursor-pointer flex flex-col justify-between transition-colors ${
                    shippingMethod === 'standard'
                      ? 'bg-paper border-forest ring-1 ring-forest'
                      : 'bg-paper/60 border-warm-parchment hover:bg-paper'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-ink flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-forest" /> Standard Archival Buffer
                    </span>
                    <span className="font-serif font-bold text-forest">
                      {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                    </span>
                  </div>
                  <p className="text-ink-muted text-[11px] leading-relaxed">
                    Estimated 3-5 business days. Moisture-resistant protective sleeves and corner guards.
                  </p>
                </label>

                <label
                  onClick={() => setShippingMethod('express')}
                  className={`p-3.5 rounded border cursor-pointer flex flex-col justify-between transition-colors ${
                    shippingMethod === 'express'
                      ? 'bg-paper border-forest ring-1 ring-forest'
                      : 'bg-paper/60 border-warm-parchment hover:bg-paper'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-ink flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-brass" /> Express Air Courier
                    </span>
                    <span className="font-serif font-bold text-ink">₹149</span>
                  </div>
                  <p className="text-ink-muted text-[11px] leading-relaxed">
                    Estimated 24-48 hours. Priority handling, heavy-duty carton, and immediate courier tracking.
                  </p>
                </label>
              </div>
            </div>

            {/* Step 3: Payment Method Simulation */}
            <div className="p-6 rounded bg-paper-light border border-warm-parchment space-y-4">
              <h3 className="font-serif text-base font-bold text-ink pb-2 border-b border-warm-parchment flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-ink text-paper text-xs flex items-center justify-center font-sans">
                  3
                </span>
                Payment Protocol (Demonstration Mode)
              </h3>

              <div className="space-y-2.5 text-xs font-sans">
                <label
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3.5 rounded border cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'upi'
                      ? 'bg-paper border-forest ring-1 ring-forest'
                      : 'bg-paper/60 border-warm-parchment'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-forest flex-shrink-0" />
                  <div className="flex-1">
                    <span className="font-bold text-ink block">Instant UPI QR / NetBanking Demo</span>
                    <span className="text-[11px] text-ink-muted">Simulate instant QR authorization</span>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded border cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'card'
                      ? 'bg-paper border-forest ring-1 ring-forest'
                      : 'bg-paper/60 border-warm-parchment'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-brass-dark flex-shrink-0" />
                  <div className="flex-1">
                    <span className="font-bold text-ink block">Credit / Debit Card (Simulated Tokenization)</span>
                    <span className="text-[11px] text-ink-muted">Simulated test card transaction</span>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 rounded border cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'cod'
                      ? 'bg-paper border-forest ring-1 ring-forest'
                      : 'bg-paper/60 border-warm-parchment'
                  }`}
                >
                  <DollarSign className="w-5 h-5 text-terracotta flex-shrink-0" />
                  <div className="flex-1">
                    <span className="font-bold text-ink block">Cash on Delivery (COD)</span>
                    <span className="text-[11px] text-ink-muted">Pay in cash or UPI upon delivery inspection</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-ink text-paper rounded font-serif text-sm font-bold uppercase tracking-wider hover:bg-forest transition-colors shadow-book flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Verifying Order Coordinates...</>
              ) : (
                <>
                  <span>Confirm &amp; Stage Order (₹{finalPayable.toLocaleString('en-IN')})</span>
                  <ArrowRight className="w-4 h-4 text-brass" />
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-ink-muted">
              By confirming, this interactive demonstration generates a verified staging dispatch 
              certificate with sample tracking without charging your card.
            </p>
          </form>

          {/* Right Column: Order Summary (Col 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded bg-paper-light border border-warm-parchment shadow-sm space-y-4">
              <h3 className="font-serif text-base font-bold text-ink pb-2 border-b border-warm-parchment">
                Bag Summary ({cart.length} items)
              </h3>

              {/* Items thumbnails list */}
              <div className="max-h-64 overflow-y-auto space-y-3 pr-1 divide-y divide-warm-parchment/60">
                {cart.map((item) => (
                  <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt=""
                      className="w-12 h-14 object-cover rounded border border-warm-parchment flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-serif text-xs font-bold text-ink truncate">
                        {item.product.name}
                      </h5>
                      <span className="text-[10px] text-ink-muted block">
                        Qty: {item.quantity} &bull; {item.product.brandName}
                      </span>
                    </div>
                    <span className="font-serif text-xs font-bold text-ink">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost calculation */}
              <div className="pt-3 border-t border-warm-parchment space-y-2 text-xs font-sans">
                <div className="flex justify-between text-ink-muted">
                  <span>Bag Subtotal</span>
                  <span className="font-semibold text-ink">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-ink-muted">
                  <span>GST Taxes (5% Avg)</span>
                  <span className="font-semibold text-ink">₹{estimatedTax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-ink-muted">
                  <span>Standard Buffer Dispatch</span>
                  <span className="font-semibold text-ink">
                    {shippingFee === 0 ? <span className="text-forest font-bold">Complimentary</span> : `₹${shippingFee}`}
                  </span>
                </div>
                {shippingMethod === 'express' && (
                  <div className="flex justify-between text-ink-muted">
                    <span>Express Air Priority</span>
                    <span className="font-semibold text-ink">₹149</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-ink pt-2 border-t border-warm-parchment">
                  <span className="font-serif">Total Payable</span>
                  <span className="font-serif text-lg text-forest">
                    ₹{finalPayable.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Order Confirmation Modal Demonstration */}
      <AnimatePresence>
        {confirmedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-xl bg-paper rounded shadow-2xl border-2 border-brass/40 overflow-hidden p-6 sm:p-8 space-y-6"
            >
              {/* Header */}
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-forest text-brass flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="editorial-tag text-brass-dark block">
                  Interactive Demo Order Placed
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                  Thank You for Your Order
                </h2>
                <p className="text-xs text-ink-muted font-sans">
                  Order Docket: <strong className="font-mono text-forest">{confirmedOrder.orderId}</strong>
                </p>
              </div>

              {/* Order specifics */}
              <div className="p-4 rounded bg-paper-light border border-warm-parchment text-xs space-y-2 font-sans">
                <div className="flex justify-between pb-1.5 border-b border-warm-parchment">
                  <span className="text-ink-muted">Recipient:</span>
                  <span className="font-bold text-ink">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-warm-parchment">
                  <span className="text-ink-muted">Destination:</span>
                  <span className="font-bold text-ink truncate max-w-xs">{confirmedOrder.address}</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-warm-parchment">
                  <span className="text-ink-muted">Payment Protocol:</span>
                  <span className="font-bold text-forest">{confirmedOrder.paymentMethod} (Demo Mode)</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="font-serif font-bold text-sm text-ink">Total Staged Amount:</span>
                  <span className="font-serif font-bold text-sm text-forest">
                    ₹{confirmedOrder.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/"
                  onClick={() => setConfirmedOrder(null)}
                  className="flex-1 py-3 bg-ink text-paper rounded text-xs font-serif font-bold uppercase tracking-wider hover:bg-forest transition-colors text-center shadow-sm"
                >
                  Return to Home Sanctuary
                </Link>
                <Link
                  to="/explore"
                  onClick={() => setConfirmedOrder(null)}
                  className="flex-1 py-3 bg-paper border border-warm-parchment text-ink rounded text-xs font-serif font-semibold hover:bg-warm-parchment/60 transition-colors text-center"
                >
                  Continue Browsing 5,000 Catalog
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
