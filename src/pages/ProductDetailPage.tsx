import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Share2,
  Clock,
  Sparkles,
  Layers
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProductCard } from '../components/common/ProductCard';
import { getProductById, getRelatedProducts, getAllProducts } from '../data/productCatalog';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useNotification } from '../context/NotificationContext';
import type { Product } from '../types/product';

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details');
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useNotification();

  // Load product
  const product = productId ? getProductById(productId) : undefined;

  // Track recently viewed products in LocalStorage
  useEffect(() => {
    if (product) {
      try {
        const stored = localStorage.getItem('rk_books_recently_viewed');
        const ids: string[] = stored ? JSON.parse(stored) : [];
        const updated = [product.id, ...ids.filter((id) => id !== product.id)].slice(0, 6);
        localStorage.setItem('rk_books_recently_viewed', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
    }
  }, [product]);

  // Load recently viewed products
  const recentlyViewed = useMemo(() => {
    if (!product) return [];
    try {
      const stored = localStorage.getItem('rk_books_recently_viewed');
      const ids: string[] = stored ? JSON.parse(stored) : [];
      const all = getAllProducts();
      return ids
        .filter((id) => id !== product.id)
        .map((id) => all.find((p) => p.id === id))
        .filter(Boolean)
        .slice(0, 4) as Product[];
    } catch {
      return [];
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-paper flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-serif text-2xl font-bold text-ink mb-2">Item Not Found</h2>
        <p className="text-sm text-ink-muted mb-6">
          The requested publication or stationery listing does not exist in our catalog.
        </p>
        <Link
          to="/explore"
          className="px-6 py-2.5 bg-ink text-paper rounded text-xs font-semibold hover:bg-forest"
        >
          Return to 5,000 Curated Items
        </Link>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product, 4);
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied to Clipboard', 'You can now share this curated item.', 'brass');
    }
  };

  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Explore', link: '/explore' },
              { label: product.categoryName, link: `/category/${product.categoryId}` },
              { label: product.brandName, link: `/brand/${product.brandId}` },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Large Product Image Gallery (Col 1-6) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Primary Large Image View */}
            <div className="relative aspect-[4/5] rounded overflow-hidden border-2 border-warm-parchment bg-paper-light shadow-book">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />

              {/* Badges on Top-Left */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none">
                {product.badges.map((badge, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-ink text-paper shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
                {product.discountPercentage && (
                  <span className="text-[11px] font-sans font-bold bg-brass text-ink px-2 py-0.5 rounded shadow-sm w-fit">
                    {product.discountPercentage}% OFF
                  </span>
                )}
              </div>

              {/* Wishlist Top-Right */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`absolute top-4 right-4 p-2.5 rounded-full transition-all shadow-md z-10 ${
                  isFavorited
                    ? 'bg-terracotta text-white'
                    : 'bg-paper/90 text-ink hover:text-terracotta'
                }`}
                aria-label="Wishlist toggle"
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3 justify-center overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-24 rounded overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-forest ring-1 ring-forest'
                      : 'border-warm-parchment opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Archival Quality Seal Banner */}
            <div className="p-4 rounded bg-paper-warm/50 border border-warm-parchment flex items-center justify-between text-xs text-ink-muted">
              <span className="flex items-center gap-1.5 font-medium text-ink">
                <ShieldCheck className="w-4 h-4 text-forest" /> Guaranteed Authorized International Edition
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="hover:text-forest flex items-center gap-1 font-semibold"
              >
                <Share2 className="w-3.5 h-3.5" /> Share Listing
              </button>
            </div>
          </div>

          {/* Right Column: Title, Pricing, Actions, Specs (Col 7-12) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              {/* Category & Publisher Header */}
              <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                <Link
                  to={`/brand/${product.brandId}`}
                  className="font-semibold text-forest hover:text-brass transition-colors tracking-wide uppercase"
                >
                  {product.brandName}
                </Link>
                <span className="font-mono">{product.subcategory}</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-ink leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex text-brass">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-current text-brass'
                          : 'text-warm-parchment fill-warm-parchment'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-ink font-sans">
                  {product.rating} / 5.0
                </span>
                <span className="text-xs text-ink-muted">
                  &bull; {product.reviewCount} customer assessments
                </span>
              </div>

              {/* Price Banner */}
              <div className="flex items-baseline gap-3 my-4 pb-4 border-b border-warm-parchment">
                <span className="font-serif text-3xl font-bold text-ink">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-ink-muted line-through font-sans">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs font-bold text-forest bg-forest/10 px-2.5 py-0.5 rounded">
                  Taxes Included &bull; Free Shipping Available
                </span>
              </div>

              {/* Short Description */}
              <p className="text-sm text-ink-muted leading-relaxed font-sans mb-4">
                {product.shortDescription}
              </p>

              {/* Stock Status */}
              <div className="flex items-center gap-2 text-xs font-semibold mb-6">
                <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-forest animate-pulse' : 'bg-terracotta'}`} />
                <span className={product.inStock ? 'text-forest' : 'text-terracotta'}>
                  {product.inStock
                    ? `In Stock (${product.stockCount} units available in archival buffer storage)`
                    : 'Currently Out of Stock'}
                </span>
              </div>
            </div>

            {/* Quantity Selector & Shopping Actions */}
            <div className="p-5 rounded bg-paper-light border border-warm-parchment space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-xs font-bold text-ink uppercase tracking-wider font-sans">
                  Quantity:
                </label>
                <div className="flex items-center border border-warm-parchment rounded bg-paper">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-ink-muted hover:text-ink font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs font-bold text-ink">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-ink-muted hover:text-ink font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleAddToCart}
                  className={`w-full py-3 px-4 rounded font-serif text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm ${
                    isAdded
                      ? 'bg-forest text-paper'
                      : 'bg-ink text-paper hover:bg-forest'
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

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleBuyNow}
                  className="w-full py-3 px-4 rounded font-serif text-xs font-bold uppercase tracking-wider bg-brass text-ink hover:bg-brass-light transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>Instant Checkout Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Key Features Bullets */}
            <div className="space-y-2 pt-2">
              <span className="editorial-tag text-ink-muted block font-bold">
                Distinguished Attributes:
              </span>
              <ul className="space-y-1.5 text-xs text-ink font-sans">
                {product.keyFeatures.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-forest font-bold mt-0.5">&bull;</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shipping & Delivery Guarantee Strip */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-warm-parchment text-center text-xs text-ink-muted">
              <div className="p-2.5 rounded bg-paper-light border border-warm-parchment">
                <Truck className="w-4 h-4 text-forest mx-auto mb-1" />
                <span className="font-semibold block text-ink">Fast Dispatch</span>
                <span className="text-[10px]">Within 24 Hours</span>
              </div>
              <div className="p-2.5 rounded bg-paper-light border border-warm-parchment">
                <ShieldCheck className="w-4 h-4 text-forest mx-auto mb-1" />
                <span className="font-semibold block text-ink">Buffer Protection</span>
                <span className="text-[10px]">Archival Guard</span>
              </div>
              <div className="p-2.5 rounded bg-paper-light border border-warm-parchment">
                <RotateCcw className="w-4 h-4 text-forest mx-auto mb-1" />
                <span className="font-semibold block text-ink">14-Day Return</span>
                <span className="text-[10px]">Easy Replacement</span>
              </div>
            </div>

          </div>
        </div>

        {/* Tabbed In-Depth Information: Details, Category Specs & Customer Reviews */}
        <div className="mt-16 pt-8 border-t border-warm-parchment">
          {/* Tab Navigation */}
          <div className="flex border-b border-warm-parchment mb-8">
            <button
              type="button"
              onClick={() => setActiveTab('details')}
              className={`pb-3 px-6 font-serif text-sm font-bold tracking-wide transition-colors border-b-2 ${
                activeTab === 'details'
                  ? 'border-forest text-forest'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              Curatorial Description
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`pb-3 px-6 font-serif text-sm font-bold tracking-wide transition-colors border-b-2 ${
                activeTab === 'specs'
                  ? 'border-forest text-forest'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              Category Specifications ({product.categoryName})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 px-6 font-serif text-sm font-bold tracking-wide transition-colors border-b-2 ${
                activeTab === 'reviews'
                  ? 'border-forest text-forest'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              Customer Reviews ({product.reviewCount})
            </button>
          </div>

          {/* Tab Content 1: Description */}
          {activeTab === 'details' && (
            <div className="max-w-4xl space-y-4 text-sm text-ink-muted font-sans leading-relaxed">
              <p>{product.description}</p>
              <p>
                As part of RK Books &amp; Stationery’s quality guarantee, every piece is inspected
                for binding alignment, chromatic fidelity, and packaging integrity before 
                dispatch from our temperature-controlled repository.
              </p>
            </div>
          )}

          {/* Tab Content 2: Category-Specific Specifications */}
          {activeTab === 'specs' && (
            <div className="max-w-3xl">
              <div className="rounded border border-warm-parchment overflow-hidden bg-paper-light">
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-warm-parchment">
                    {/* Common fields */}
                    <tr className="bg-paper">
                      <th className="py-2.5 px-4 font-bold text-ink w-1/3">Brand / Publisher</th>
                      <td className="py-2.5 px-4 text-ink-muted font-medium">{product.brandName}</td>
                    </tr>
                    <tr>
                      <th className="py-2.5 px-4 font-bold text-ink">Discipline</th>
                      <td className="py-2.5 px-4 text-ink-muted">{product.categoryName}</td>
                    </tr>
                    <tr className="bg-paper">
                      <th className="py-2.5 px-4 font-bold text-ink">Subcategory</th>
                      <td className="py-2.5 px-4 text-ink-muted">{product.subcategory}</td>
                    </tr>

                    {/* Category-specific specifications required by user prompt */}
                    {product.specifics.type === 'books' && (
                      <>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Author / Editor</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.author}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Edition</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.edition}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Binding Type</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.binding}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">International ISBN</th>
                          <td className="py-2.5 px-4 font-mono text-ink-muted">{product.specifics.specs.isbn}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Page Count</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.pages} Pages</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Year of Publication</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.publishYear}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Language</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.language}</td>
                        </tr>
                      </>
                    )}

                    {product.specifics.type === 'educational' && (
                      <>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Academic Subject</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.subject}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Grade / Class Suitability</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.gradeLevel}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Pedagogical Purpose</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.learningPurpose}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Included Materials</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.includedMaterials}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Language of Instruction</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.language}</td>
                        </tr>
                      </>
                    )}

                    {product.specifics.type === 'office' && (
                      <>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Construction Material</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.material}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Dimensions</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.dimensions}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Pack Quantity</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.packQuantity}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Primary Tone / Finish</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.color}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Recommended Workspace Usage</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.usage}</td>
                        </tr>
                      </>
                    )}

                    {product.specifics.type === 'school' && (
                      <>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Recommended Age / Class</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.ageGroup}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Material Composition</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.material}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Dimensions</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.dimensions}</td>
                        </tr>
                        {product.specifics.specs.capacity && (
                          <tr className="bg-paper">
                            <th className="py-2.5 px-4 font-bold text-ink">Capacity</th>
                            <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.capacity}</td>
                          </tr>
                        )}
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Included Package Items</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.includedItems}</td>
                        </tr>
                      </>
                    )}

                    {product.specifics.type === 'art' && (
                      <>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Artistic Medium</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.medium}</td>
                        </tr>
                        <tr className="bg-paper">
                          <th className="py-2.5 px-4 font-bold text-ink">Base Material / Grain</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.material}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Color Range / Spectrum</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.colorRange}</td>
                        </tr>
                        {product.specifics.specs.brushType && (
                          <tr className="bg-paper">
                            <th className="py-2.5 px-4 font-bold text-ink">Brush Tip Geometry</th>
                            <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.brushType}</td>
                          </tr>
                        )}
                        <tr>
                          <th className="py-2.5 px-4 font-bold text-ink">Surface Compatibility</th>
                          <td className="py-2.5 px-4 text-ink-muted">{product.specifics.specs.surfaceCompatibility}</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab Content 3: Reviews */}
          {activeTab === 'reviews' && (
            <div className="max-w-3xl space-y-4">
              <div className="p-4 rounded bg-paper-light border border-warm-parchment flex items-center justify-between">
                <div>
                  <span className="font-serif text-2xl font-bold text-ink">{product.rating} out of 5</span>
                  <div className="flex text-brass mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-brass" />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-ink-muted font-sans">
                  Based on {product.reviewCount} verified purchases
                </span>
              </div>

              {/* Sample Verified Reviews */}
              <div className="divide-y divide-warm-parchment/70">
                {[
                  {
                    author: 'Prof. Ramesh Sharma',
                    role: 'Department Head',
                    comment: 'Exemplary print and paper quality. Meticulously packaged with no bent corners.',
                    rating: 5,
                    date: 'October 2026'
                  },
                  {
                    author: 'Aparna Sen',
                    role: 'Fine Artist & Scribe',
                    comment: 'Authentic formulation. Flow and tooth adhere perfectly to archival standards.',
                    rating: 5,
                    date: 'November 2026'
                  }
                ].map((rev, i) => (
                  <div key={i} className="py-4 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-ink">{rev.author} &bull; <span className="text-ink-muted font-normal">{rev.role}</span></span>
                      <span className="text-ink-muted">{rev.date}</span>
                    </div>
                    <div className="flex text-brass">
                      {[...Array(rev.rating)].map((_, j) => (
                        <Star key={j} className="w-3 h-3 fill-current text-brass" />
                      ))}
                    </div>
                    <p className="text-ink-muted pt-1 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-warm-parchment">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="editorial-tag text-forest block mb-1">Complementary Curations</span>
                <h3 className="font-serif text-2xl font-bold text-ink">Related Works &amp; Accessories</h3>
              </div>
              <Link
                to={`/category/${product.categoryId}`}
                className="text-xs font-serif font-bold text-forest hover:text-brass flex items-center gap-1"
              >
                More in {product.categoryName} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed Products Section */}
        {recentlyViewed.length > 0 && (
          <div className="mt-16 pt-10 border-t border-warm-parchment">
            <h3 className="font-serif text-xl font-bold text-ink mb-6">Recently Viewed Items</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
