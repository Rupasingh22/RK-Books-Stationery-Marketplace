import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CategoryFilterSidebar } from '../components/category/CategoryFilterSidebar';
import { ProductCard } from '../components/common/ProductCard';
import { ProductQuickView } from '../components/common/ProductQuickView';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { getAllProducts, filterAndSortProducts } from '../data/productCatalog';
import { CATEGORIES_LIST } from '../data/categories';
import type { FilterState, Product, CategoryId } from '../types/product';
import { SlidersHorizontal, ArrowUpDown, BookOpen, Layers } from 'lucide-react';

const ITEMS_PER_PAGE = 24;

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Initialize filter state from search params
  const initialCategory = (searchParams.get('category') as CategoryId) || 'all';
  const initialSubcategory = searchParams.get('sub') || 'all';
  const initialBrand = searchParams.get('brand') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = (searchParams.get('sort') as any) || 'featured';

  const [filterState, setFilterState] = useState<FilterState>({
    searchQuery: initialSearch,
    categoryId: initialCategory,
    subcategory: initialSubcategory,
    brandId: initialBrand,
    minPrice: 0,
    maxPrice: 10000,
    inStockOnly: false,
    ratingFilter: 0,
    sortBy: initialSort,
  });

  // Sync with searchParams when URL query changes
  useEffect(() => {
    const search = searchParams.get('search');
    const cat = searchParams.get('category') as CategoryId;
    const sub = searchParams.get('sub');
    const brand = searchParams.get('brand');
    const sort = searchParams.get('sort') as any;

    setFilterState((prev) => ({
      ...prev,
      searchQuery: search !== null ? search : prev.searchQuery,
      categoryId: cat || prev.categoryId,
      subcategory: sub || prev.subcategory,
      brandId: brand || prev.brandId,
      sortBy: sort || prev.sortBy,
    }));
  }, [searchParams]);

  const allProducts = useMemo(() => getAllProducts(), []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(allProducts, filterState);
  }, [allProducts, filterState]);

  // Reset page to 1 on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filterState]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleFilterUpdate = (updates: Partial<FilterState>) => {
    setFilterState((prev) => {
      const next = { ...prev, ...updates };
      // Update URL search parameters
      const params = new URLSearchParams();
      if (next.searchQuery) params.set('search', next.searchQuery);
      if (next.categoryId !== 'all') params.set('category', next.categoryId);
      if (next.subcategory !== 'all') params.set('sub', next.subcategory);
      if (next.brandId !== 'all') params.set('brand', next.brandId);
      if (next.sortBy !== 'featured') params.set('sort', next.sortBy);
      setSearchParams(params, { replace: true });
      return next;
    });
  };

  const handleResetFilters = () => {
    setFilterState({
      searchQuery: '',
      categoryId: 'all',
      subcategory: 'all',
      brandId: 'all',
      minPrice: 0,
      maxPrice: 10000,
      inStockOnly: false,
      ratingFilter: 0,
      sortBy: 'featured',
    });
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Explore All Curations' },
              ...(filterState.categoryId !== 'all'
                ? [
                    {
                      label:
                        CATEGORIES_LIST.find((c) => c.id === filterState.categoryId)?.name ||
                        filterState.categoryId,
                    },
                  ]
                : []),
            ]}
          />
        </div>
      </div>

      {/* Explore Master Banner */}
      <div className="bg-paper-light border-b border-warm-parchment py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-warm-parchment text-forest text-xs font-sans font-bold uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Unified Catalog Directory</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Explore 5,000 Cataloged Curations
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted font-sans mt-1 max-w-xl">
              Browse the complete portfolio across Books, Educational Materials, Office 
              Supplies, School Products, and Fine Art mediums from 100 distinguished makers.
            </p>
          </div>

          {/* Quick Category Switcher Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES_LIST.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="px-3 py-1.5 rounded bg-paper border border-warm-parchment hover:border-forest text-xs font-serif font-bold text-ink hover:text-forest transition-colors shadow-xs"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content: Sidebar + Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Filter Sidebar (Col 1-4 on desktop) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-24">
            <CategoryFilterSidebar
              filterState={filterState}
              onFilterChange={handleFilterUpdate}
              onResetFilters={handleResetFilters}
              totalResultsCount={filteredProducts.length}
            />
          </div>

          {/* Mobile Filter Toggle Button */}
          <div className="lg:hidden col-span-1 flex items-center justify-between gap-4 mb-4">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="flex-1 py-2.5 px-4 bg-paper rounded border border-warm-parchment text-xs font-semibold text-ink flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4 text-forest" />
              <span>Filters ({filteredProducts.length} Results)</span>
            </button>
          </div>

          {/* Mobile Filter Collapsible Area */}
          {isMobileFilterOpen && (
            <div className="lg:hidden col-span-1 mb-6">
              <CategoryFilterSidebar
                filterState={filterState}
                onFilterChange={handleFilterUpdate}
                onResetFilters={handleResetFilters}
                totalResultsCount={filteredProducts.length}
              />
            </div>
          )}

          {/* Right Column: Catalog Grid & Sorting Bar (Col 5-12 on desktop) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Sorting & Status Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded bg-paper-light border border-warm-parchment">
              <div className="text-xs text-ink font-sans">
                Showing{' '}
                <span className="font-bold">
                  {filteredProducts.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}–
                  {Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length)}
                </span>{' '}
                of <span className="font-bold">{filteredProducts.length.toLocaleString('en-IN')}</span> listings
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted" />
                <label htmlFor="sort-select" className="text-xs text-ink-muted font-sans whitespace-nowrap">
                  Sort By:
                </label>
                <select
                  id="sort-select"
                  value={filterState.sortBy}
                  onChange={(e) => handleFilterUpdate({ sortBy: e.target.value as any })}
                  className="bg-paper border border-warm-parchment rounded px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-forest font-sans"
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No Catalog Listings Match Your Filters"
                description="We couldn't find any products matching your specific combination of filters. Try broadening your price range or resetting discipline filters."
                actionText="Reset All Filters"
                onAction={handleResetFilters}
              />
            )}

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 200, behavior: 'smooth' });
              }}
            />

          </div>

        </div>
      </div>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
