import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/common/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, wishlistCount, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveAllToBag = () => {
    wishlist.forEach((product) => {
      addToCart(product, 1);
    });
    clearWishlist();
  };

  if (wishlistCount === 0) {
    return (
      <div className="bg-paper min-h-screen">
        <div className="border-b border-warm-parchment bg-paper-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'Saved Wishlist' }]} />
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-warm-parchment/60 flex items-center justify-center mx-auto mb-6 text-terracotta">
            <Heart className="w-10 h-10 opacity-60 fill-current" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-ink mb-2">
            Your Wishlist is Empty
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed font-sans max-w-md mx-auto mb-8">
            Keep track of titles, rare editions, luxury pens, and studio mediums you wish to 
            revisit by clicking the heart icon on any product card.
          </p>
          <Link
            to="/explore"
            className="px-8 py-3 bg-ink text-paper rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-forest transition-colors shadow-sm inline-block"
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
          <Breadcrumbs items={[{ label: 'Saved Wishlist' }]} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 mb-8 border-b border-warm-parchment gap-4">
          <div>
            <span className="editorial-tag text-terracotta block mb-1">Personal Archive</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Your Saved Curations ({wishlistCount})
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleMoveAllToBag}
              className="px-4 py-2 bg-ink text-paper rounded text-xs font-serif font-bold uppercase tracking-wider hover:bg-forest transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-brass" /> Move All to Bag
            </button>
            <button
              type="button"
              onClick={clearWishlist}
              className="px-3 py-2 text-xs text-ink-muted hover:text-terracotta transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-6 rounded bg-paper-light border border-warm-parchment flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-serif text-base font-bold text-ink">Ready to complete your collection?</h4>
            <p className="text-xs text-ink-muted font-sans mt-0.5">
              Items saved in your wishlist remain stored in your local session.
            </p>
          </div>
          <Link
            to="/cart"
            className="px-6 py-2.5 bg-forest text-paper rounded font-serif text-xs font-bold hover:bg-forest-dark transition-colors flex items-center gap-1.5"
          >
            <span>Proceed to Shopping Bag</span>
            <ArrowRight className="w-3.5 h-3.5 text-brass" />
          </Link>
        </div>

      </div>
    </div>
  );
};
