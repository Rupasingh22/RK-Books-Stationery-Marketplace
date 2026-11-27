import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star, Check } from 'lucide-react';
import type { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1600);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col bg-paper rounded border border-warm-parchment hover:border-brass/70 shadow-book hover:shadow-book-hover transition-all duration-300 relative overflow-hidden h-full"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/5] bg-paper-light overflow-hidden flex items-center justify-center">
        <Link to={`/product/${product.id}`} className="w-full h-full block">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges on Top-Left */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {product.badges.slice(0, 2).map((badge, idx) => (
            <span
              key={idx}
              className={`text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm ${
                badge === 'Bestseller'
                  ? 'bg-ink text-paper border border-brass/40'
                  : badge === 'New Arrival'
                  ? 'bg-forest text-paper'
                  : 'bg-terracotta text-white'
              }`}
            >
              {badge}
            </span>
          ))}
          {product.discountPercentage && (
            <span className="text-[10px] font-sans font-bold bg-brass text-ink px-1.5 py-0.5 rounded shadow-sm w-fit">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button Top-Right */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full transition-all shadow-sm z-10 ${
            isFavorited
              ? 'bg-terracotta text-white'
              : 'bg-paper/90 text-ink-muted hover:text-terracotta hover:bg-paper'
          }`}
          aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Action Overlay: Quick View */}
        {onQuickView && (
          <div className="absolute inset-x-0 bottom-2 px-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={handleQuickViewClick}
              className="w-full py-2 bg-paper/95 text-ink text-xs font-semibold rounded shadow-md border border-warm-parchment hover:bg-ink hover:text-paper transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5 text-brass" /> Quick View
            </button>
          </div>
        )}
      </div>

      {/* Card Content Details */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-paper">
        <div>
          {/* Brand/Publisher & Category Pill */}
          <div className="flex items-center justify-between text-[11px] text-ink-muted mb-1.5">
            <Link
              to={`/brand/${product.brandId}`}
              className="font-medium hover:text-forest transition-colors truncate max-w-[65%]"
            >
              {product.brandName}
            </Link>
            <span className="text-[10px] font-mono opacity-80 truncate">{product.categoryName}</span>
          </div>

          {/* Product Title */}
          <Link to={`/product/${product.id}`} className="block group-hover:text-forest transition-colors">
            <h3 className="font-serif text-sm font-bold text-ink leading-snug line-clamp-2 min-h-[2.5rem]">
              {product.name}
            </h3>
          </Link>

          {/* Star Rating Display */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex text-brass">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating) ? 'fill-current text-brass' : 'text-warm-parchment fill-warm-parchment'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-ink-muted font-sans">
              {product.rating} <span className="opacity-70 font-normal">({product.reviewCount})</span>
            </span>
          </div>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="mt-4 pt-3 border-t border-warm-parchment/70 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-base font-bold text-ink">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-ink-muted/70 line-through font-sans">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <span className="text-[10px] text-forest font-medium block">
              {product.inStock ? 'In Stock &bull; Archival Pack' : 'Out of Stock'}
            </span>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className={`p-2 sm:px-3 sm:py-2 rounded text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm ${
              isAddedRecently
                ? 'bg-forest text-paper'
                : product.inStock
                ? 'bg-ink text-paper hover:bg-forest'
                : 'bg-warm-parchment text-ink-muted cursor-not-allowed'
            }`}
            aria-label="Add to shopping bag"
          >
            {isAddedRecently ? (
              <>
                <Check className="w-3.5 h-3.5 text-brass" />
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-brass" />
                <span className="hidden sm:inline">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
