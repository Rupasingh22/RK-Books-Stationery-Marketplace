import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingBag, Star, Check, ArrowRight } from 'lucide-react';
import type { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({ product, onClose }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) return null;

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-paper rounded shadow-2xl border border-warm-parchment overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-paper/80 text-ink-muted hover:text-ink hover:bg-warm-parchment z-20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Images Gallery */}
          <div className="md:w-1/2 p-6 bg-paper-light border-b md:border-b-0 md:border-r border-warm-parchment flex flex-col justify-between">
            <div className="relative aspect-[4/5] rounded overflow-hidden border border-warm-parchment bg-paper mb-3">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badges.length > 0 && (
                <span className="absolute top-3 left-3 bg-ink text-paper text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                  {product.badges[0]}
                </span>
              )}
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-2 justify-center">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-14 h-16 rounded overflow-hidden border transition-all ${
                    selectedImageIndex === idx ? 'border-forest ring-1 ring-forest' : 'border-warm-parchment opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Summary & Purchase Actions */}
          <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-ink-muted mb-1">
                <Link
                  to={`/brand/${product.brandId}`}
                  onClick={onClose}
                  className="font-medium text-forest hover:text-brass"
                >
                  {product.brandName}
                </Link>
                <span>{product.subcategory}</span>
              </div>

              <h2 className="font-serif text-xl font-bold text-ink leading-tight mb-2">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex text-brass">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-current text-brass' : 'text-warm-parchment fill-warm-parchment'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-ink-muted font-sans font-medium">
                  {product.rating} &bull; {product.reviewCount} verified reviews
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-4 pb-3 border-b border-warm-parchment">
                <span className="font-serif text-2xl font-bold text-ink">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-ink-muted line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="text-xs font-bold text-terracotta bg-terracotta/10 px-2 py-0.5 rounded">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>

              <p className="text-xs text-ink-muted leading-relaxed mb-4">
                {product.shortDescription}
              </p>

              {/* Key Features Bullet points */}
              <div className="space-y-1.5 mb-6 text-xs text-ink font-sans">
                {product.keyFeatures.slice(0, 3).map((feat, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-brass font-bold">&bull;</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-warm-parchment space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity selector */}
                <div className="flex items-center border border-warm-parchment rounded bg-paper-light">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2.5 py-1 text-ink-muted hover:text-ink font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2.5 py-1 text-ink-muted hover:text-ink font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 py-2.5 px-4 rounded text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm ${
                    isAdded ? 'bg-forest text-paper' : 'bg-ink text-paper hover:bg-forest'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-brass" /> Added to Shopping Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-brass" /> Add to Shopping Bag
                    </>
                  )}
                </button>

                {/* Wishlist toggle */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded border transition-colors ${
                    isFavorited
                      ? 'bg-terracotta text-white border-terracotta'
                      : 'border-warm-parchment bg-paper text-ink hover:text-terracotta'
                  }`}
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Full Product Detail Link */}
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="block text-center text-xs text-forest hover:text-brass font-medium pt-1"
              >
                View Complete Specifications &amp; Archival Notes <ArrowRight className="w-3 h-3 inline ml-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
