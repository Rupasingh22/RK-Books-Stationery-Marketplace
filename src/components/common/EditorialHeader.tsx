import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Briefcase,
  School,
  Palette,
  Sparkles,
  PhoneCall,
  Clock
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES_LIST } from '../../data/categories';
import { searchProducts } from '../../data/productCatalog';
import type { Product } from '../../types/product';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  books: <BookOpen className="w-5 h-5 text-terracotta" />,
  'educational-materials': <GraduationCap className="w-5 h-5 text-forest" />,
  'office-supplies': <Briefcase className="w-5 h-5 text-brass" />,
  'school-products': <School className="w-5 h-5 text-sage-dark" />,
  'art-supplies': <Palette className="w-5 h-5 text-ink" />,
};

export const EditorialHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isExploreMenuOpen, setIsExploreMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedPreviewCategory, setSelectedPreviewCategory] = useState(CATEGORIES_LIST[0]);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { cartCount, openCartDrawer } = useCart();
  const { wishlistCount } = useWishlist();

  // Scroll detection for sticky header shadow and height compaction
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsExploreMenuOpen(false);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  // Click outside listener for Explore dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(event.target as Node)) {
        setIsExploreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Real-time search handler
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const results = searchProducts(searchQuery, 6);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Auto-focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* 1. Slim Announcement Strip */}
      <div className="bg-forest text-paper-warm text-xs font-sans tracking-wide border-b border-forest-dark/40 py-1.5 px-4 sm:px-8 relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brass animate-pulse" />
            <span className="font-medium text-brass-light hidden sm:inline">The Editorial Gazette:</span>
            <span className="text-paper/90">
              Complimentary Archival Packaging on Orders Over ₹999 &bull; Global Academic Dispatch
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-paper/80 text-xs">
            <span className="flex items-center gap-1.5 hover:text-brass transition-colors">
              <Clock className="w-3.5 h-3.5 text-brass" /> Dispatch within 24h
            </span>
            <Link to="/contact" className="hover:text-brass transition-colors flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-brass" /> Institutional Desk
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Brand Masthead & Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          isScrolled
            ? 'bg-paper/95 backdrop-blur-md shadow-book border-b border-warm-parchment py-3'
            : 'bg-paper border-b border-warm-parchment/80 py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left: Brand Identity Masthead */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded border border-brass/50 bg-ink flex items-center justify-center text-paper shadow-sm group-hover:border-brass transition-colors relative overflow-hidden">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tighter text-brass-light">
                  RK
                </span>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-brass via-brass-light to-brass" />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink group-hover:text-forest transition-colors">
                    RK Books &amp; Stationery
                  </span>
                </div>
              </div>
            </Link>

            {/* Center: Main Navigation (Desktop) */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium tracking-wide rounded transition-colors ${
                    isActive
                      ? 'text-forest font-semibold border-b-2 border-forest'
                      : 'text-ink hover:text-forest hover:bg-warm-parchment/40'
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium tracking-wide rounded transition-colors ${
                    isActive
                      ? 'text-forest font-semibold border-b-2 border-forest'
                      : 'text-ink hover:text-forest hover:bg-warm-parchment/40'
                  }`
                }
              >
                About
              </NavLink>

              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium tracking-wide rounded transition-colors ${
                    isActive
                      ? 'text-forest font-semibold border-b-2 border-forest'
                      : 'text-ink hover:text-forest hover:bg-warm-parchment/40'
                  }`
                }
              >
                Services
              </NavLink>

              {/* Explore Dropdown Trigger */}
              <div ref={exploreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsExploreMenuOpen(!isExploreMenuOpen)}
                  onMouseEnter={() => setIsExploreMenuOpen(true)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium tracking-wide rounded transition-colors ${
                    isExploreMenuOpen || location.pathname.startsWith('/category') || location.pathname === '/explore'
                      ? 'text-forest font-semibold bg-warm-parchment/50'
                      : 'text-ink hover:text-forest hover:bg-warm-parchment/40'
                  }`}
                  aria-expanded={isExploreMenuOpen}
                >
                  <span>Explore</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExploreMenuOpen ? 'rotate-180 text-brass' : 'text-ink-muted'
                    }`}
                  />
                </button>

                {/* Structured Editorial Dropdown Menu */}
                <AnimatePresence>
                  {isExploreMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      onMouseLeave={() => setIsExploreMenuOpen(false)}
                      className="absolute left-1/2 -translate-x-1/2 mt-2 w-[720px] bg-paper-light border border-warm-parchment rounded shadow-book-hover z-50 overflow-hidden"
                    >
                      <div className="grid grid-cols-12 divide-x divide-warm-parchment">
                        {/* Column 1: Category Directory */}
                        <div className="col-span-7 p-4 bg-paper/60">
                          <div className="flex items-center justify-between pb-3 mb-2 border-b border-warm-parchment">
                            <span className="editorial-tag text-ink-muted">The Five Master Curations</span>
                            <Link
                              to="/explore"
                              onClick={() => setIsExploreMenuOpen(false)}
                              className="text-xs text-forest hover:text-brass font-medium flex items-center gap-1"
                            >
                              View All 5,000 Items <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>

                          <div className="space-y-1">
                            {CATEGORIES_LIST.map((category) => {
                              const isSelected = selectedPreviewCategory.id === category.id;
                              return (
                                <Link
                                  key={category.id}
                                  to={`/category/${category.id}`}
                                  onMouseEnter={() => setSelectedPreviewCategory(category)}
                                  onClick={() => setIsExploreMenuOpen(false)}
                                  className={`group flex items-start gap-3 p-2.5 rounded transition-all ${
                                    isSelected ? 'bg-warm-parchment/60' : 'hover:bg-warm-parchment/30'
                                  }`}
                                >
                                  <div className="p-2 rounded bg-paper border border-warm-parchment flex-shrink-0 group-hover:border-brass transition-colors">
                                    {CATEGORY_ICONS[category.id]}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                      <h4 className="font-serif text-sm font-bold text-ink group-hover:text-forest transition-colors">
                                        {category.name}
                                      </h4>
                                      <span className="text-[11px] text-ink-muted font-sans">
                                        1,000 items &bull; 20 Brands
                                      </span>
                                    </div>
                                    <p className="text-xs text-ink-muted line-clamp-1 mt-0.5">
                                      {category.subtitle}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {/* Column 2: Selected Category Visual Preview */}
                        <div className="col-span-5 p-5 bg-paper-warm/30 flex flex-col justify-between">
                          <div>
                            <div className="relative h-32 rounded overflow-hidden mb-3 border border-warm-parchment">
                              <img
                                src={selectedPreviewCategory.heroImage}
                                alt={selectedPreviewCategory.name}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                              <span className="absolute bottom-2 left-2 text-xs font-serif text-paper font-semibold px-2 py-0.5 rounded bg-ink/70">
                                {selectedPreviewCategory.name} Focus
                              </span>
                            </div>

                            <h5 className="font-serif text-sm font-bold text-ink mb-1">
                              Featured Subcategories:
                            </h5>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {selectedPreviewCategory.subcategories.slice(0, 5).map((sub, idx) => (
                                <Link
                                  key={idx}
                                  to={`/category/${selectedPreviewCategory.id}?sub=${encodeURIComponent(sub)}`}
                                  onClick={() => setIsExploreMenuOpen(false)}
                                  className="text-[11px] px-2 py-0.5 rounded bg-paper border border-warm-parchment text-ink-muted hover:text-ink hover:border-brass transition-colors"
                                >
                                  {sub}
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-warm-parchment/60 mt-3">
                            <p className="font-serif text-xs italic text-ink-muted line-clamp-2">
                              &ldquo;{selectedPreviewCategory.editorialQuote.quote}&rdquo;
                            </p>
                            <span className="block text-[10px] text-brass-dark font-sans uppercase tracking-wider mt-1">
                              — {selectedPreviewCategory.editorialQuote.author}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium tracking-wide rounded transition-colors ${
                    isActive
                      ? 'text-forest font-semibold border-b-2 border-forest'
                      : 'text-ink hover:text-forest hover:bg-warm-parchment/40'
                  }`
                }
              >
                Contact
              </NavLink>
            </nav>

            {/* Right: Search, Wishlist, Shopping Bag & Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Toggle Button */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 sm:px-3 sm:py-2 text-ink hover:text-forest rounded flex items-center gap-2 bg-warm-parchment/40 hover:bg-warm-parchment/70 transition-colors border border-transparent hover:border-warm-parchment focus:outline-none"
                aria-label="Search Catalog"
              >
                <Search className="w-4 h-4 text-ink-muted" />
                <span className="hidden md:inline text-xs text-ink-muted font-sans">
                  Search 5,000 items...
                </span>
                <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-ink-muted/80 bg-paper rounded border border-warm-parchment">
                  /
                </kbd>
              </button>

              {/* Wishlist Link with dynamic counter */}
              <Link
                to="/wishlist"
                className="relative p-2 text-ink hover:text-forest rounded hover:bg-warm-parchment/40 transition-colors focus:outline-none"
                aria-label="View Wishlist"
              >
                <Heart className="w-5 h-5 text-ink-muted hover:text-terracotta transition-colors" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-in zoom-in">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Bag Button with dynamic counter */}
              <button
                type="button"
                onClick={openCartDrawer}
                className="relative flex items-center gap-2 p-2 sm:px-3 sm:py-2 bg-ink text-paper rounded hover:bg-forest transition-colors shadow-sm focus:outline-none group"
                aria-label="View Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4 text-brass group-hover:scale-105 transition-transform" />
                <span className="hidden sm:inline font-sans text-xs font-semibold tracking-wide">
                  Bag
                </span>
                {cartCount > 0 && (
                  <span className="w-5 h-5 bg-brass text-ink text-[11px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-ink hover:text-forest rounded hover:bg-warm-parchment/50 transition-colors focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Global Full-Screen Interactive Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-ink/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl bg-paper-light rounded shadow-book-hover border border-warm-parchment overflow-hidden"
            >
              <form onSubmit={handleSearchSubmit} className="relative border-b border-warm-parchment">
                <div className="flex items-center px-4 py-3.5 gap-3">
                  <Search className="w-5 h-5 text-brass flex-shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search books, authors, brands, office tools, art supplies..."
                    className="w-full bg-transparent text-ink placeholder:text-ink-muted text-base focus:outline-none font-sans"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-ink-muted hover:text-ink"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="p-1 rounded text-ink-muted hover:text-ink hover:bg-warm-parchment/60 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </form>

              {/* Instant Search Results / Suggestions */}
              <div className="max-h-96 overflow-y-auto p-4 divide-y divide-warm-parchment/60">
                {searchQuery.trim().length < 2 ? (
                  <div>
                    <span className="editorial-tag text-ink-muted block mb-3">Popular Search Inspirations</span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Penguin Classics',
                        'Winsor & Newton Watercolors',
                        'Classmate Ruled Notebooks',
                        'NCERT Solutions',
                        'Parker Fountain Pens',
                        'Wildcraft Backpacks',
                        'Faber-Castell Polychromos',
                        'Oxford English Dictionary'
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSearchQuery(item);
                            navigate(`/explore?search=${encodeURIComponent(item)}`);
                            setIsSearchOpen(false);
                          }}
                          className="px-3 py-1.5 text-xs rounded bg-warm-parchment/50 hover:bg-forest hover:text-paper transition-colors text-ink"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : searchResults.length > 0 ? (
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-2 text-xs text-ink-muted font-sans">
                      <span>Matching Titles ({searchResults.length} shown)</span>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="text-forest hover:text-brass font-medium flex items-center gap-1"
                      >
                        View all in catalog <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {searchResults.map((product) => (
                        <Link
                          key={product.id}
                          to={`/product/${product.id}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center gap-3 p-2 rounded hover:bg-warm-parchment/40 transition-colors group"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-14 object-cover rounded border border-warm-parchment"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-sm font-semibold text-ink group-hover:text-forest line-clamp-1">
                              {product.name}
                            </h4>
                            <p className="text-xs text-ink-muted">
                              {product.brandName} &bull; {product.categoryName}
                            </p>
                          </div>
                          <span className="font-serif text-sm font-bold text-ink">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <p className="font-serif text-base text-ink">No exact matches found for &ldquo;{searchQuery}&rdquo;</p>
                    <p className="text-xs text-ink-muted mt-1">
                      Try searching with broader terms or browse our five categories.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Refined Mobile Slide-In Navigation Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-ink/60 backdrop-blur-sm"
            />

            {/* Slide-in drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="relative w-4/5 max-w-sm bg-paper h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between pb-4 border-b border-warm-parchment">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-ink text-brass flex items-center justify-center font-serif font-bold text-sm">
                      RK
                    </div>
                    <span className="font-serif font-bold text-base text-ink">
                      RK Books &amp; Stationery
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded text-ink-muted hover:text-ink"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Primary Nav Links */}
                <div className="py-4 space-y-1">
                  <NavLink
                    to="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded text-base font-medium text-ink hover:bg-warm-parchment"
                  >
                    Home
                  </NavLink>
                  <NavLink
                    to="/about"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded text-base font-medium text-ink hover:bg-warm-parchment"
                  >
                    About RK
                  </NavLink>
                  <NavLink
                    to="/services"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded text-base font-medium text-ink hover:bg-warm-parchment"
                  >
                    Services &amp; Solutions
                  </NavLink>
                  <NavLink
                    to="/explore"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded text-base font-medium text-ink hover:bg-warm-parchment"
                  >
                    Complete 5,000 Catalog
                  </NavLink>
                  <NavLink
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded text-base font-medium text-ink hover:bg-warm-parchment"
                  >
                    Contact &amp; Institutional Desk
                  </NavLink>
                </div>

                {/* 5 Categories List */}
                <div className="pt-4 border-t border-warm-parchment">
                  <span className="editorial-tag text-ink-muted block mb-2 px-3">Browse Categories</span>
                  <div className="space-y-1">
                    {CATEGORIES_LIST.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/category/${cat.id}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-ink hover:bg-warm-parchment rounded group"
                      >
                        <div className="w-7 h-7 rounded bg-paper-light border border-warm-parchment flex items-center justify-center">
                          {CATEGORY_ICONS[cat.id]}
                        </div>
                        <span className="font-serif font-semibold">{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Drawer Actions */}
              <div className="p-6 bg-paper-warm/40 border-t border-warm-parchment">
                <Link
                  to="/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-sm text-ink"
                >
                  <span className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-terracotta" /> Saved in Wishlist
                  </span>
                  <span className="font-bold">{wishlistCount}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openCartDrawer();
                  }}
                  className="w-full mt-3 py-2.5 bg-ink text-paper rounded text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-brass" /> View Shopping Bag ({cartCount})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
