import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link, Navigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CategoryHeaderBanner } from '../components/category/CategoryHeaderBanner';
import { CategoryFilterSidebar } from '../components/category/CategoryFilterSidebar';
import { ProductCard } from '../components/common/ProductCard';
import { ProductQuickView } from '../components/common/ProductQuickView';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { CATEGORIES_DATA } from '../data/categories';
import { BRANDS_BY_CATEGORY } from '../data/brands';
import { getProductsByCategory, filterAndSortProducts } from '../data/productCatalog';
import type { CategoryId, FilterState, Product } from '../types/product';
import { SlidersHorizontal, ArrowUpDown, Award, ArrowRight } from 'lucide-react';

const ITEMS_PER_PAGE = 24;

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Validate category
  const validCategory = categoryId && CATEGORIES_DATA[categoryId as CategoryId];
  if (!validCategory) {
    return <Navigate to="/explore" replace />;
  }

  const categoryInfo = validCategory;
  const categoryBrands = BRANDS_BY_CATEGORY[categoryInfo.id] || [];

  // Filter state
  const initialSubcategory = searchParams.get('sub') || 'all';
  const initialBrand = searchParams.get('brand') || 'all';
  const initialSort = (searchParams.get('sort') as any) || 'featured';

  const [filterState, setFilterState] = useState<FilterState>({
    searchQuery: '',
    categoryId: categoryInfo.id,
    subcategory: initialSubcategory,
    brandId: initialBrand,
    minPrice: 0,
    maxPrice: 10000,
    inStockOnly: false,
    ratingFilter: 0,
    sortBy: initialSort,
  });

  // Sync categoryId change
  useEffect(() => {
    setFilterState((prev) => ({
      ...prev,
      categoryId: categoryInfo.id,
      subcategory: searchParams.get('sub') || 'all',
      brandId: searchParams.get('brand') || 'all',
      sortBy: (searchParams.get('sort') as any) || 'featured',
    }));
    setCurrentPage(1);
  }, [categoryInfo.id, searchParams]);

  // Load category products
  const categoryProducts = useMemo(() => {
    return getProductsByCategory(categoryInfo.id);
  }, [categoryInfo.id]);

  // Filter & sort
  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(categoryProducts, filterState);
  }, [categoryProducts, filterState]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleFilterUpdate = (updates: Partial<FilterState>) => {
    setFilterState((prev) => {
      const next = { ...prev, ...updates };
      const params = new URLSearchParams();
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
      categoryId: categoryInfo.id,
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
              { label: 'Explore All Categories', link: '/explore' },
              { label: categoryInfo.name },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 1. Category Banner */}
        <CategoryHeaderBanner category={categoryInfo} />

        {/* 2. Subcategory Navigation Ribbon */}
        <div className="mb-8">
          <span className="editorial-tag text-ink-muted block mb-2">
            Explore Specific Subcategories
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              type="button"
              onClick={() => handleFilterUpdate({ subcategory: 'all' })}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                filterState.subcategory === 'all'
                  ? 'bg-ink text-paper'
                  : 'bg-paper-light border border-warm-parchment text-ink-muted hover:text-ink'
              }`}
            >
              All {categoryInfo.name} ({categoryProducts.length})
            </button>
            {categoryInfo.subcategories.map((sub, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleFilterUpdate({ subcategory: sub })}
                className={`px-3.5 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                  filterState.subcategory === sub
                    ? 'bg-forest text-paper'
                    : 'bg-paper-light border border-warm-parchment text-ink-muted hover:text-ink'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Featured 20 Brands for this Category */}
        <div className="mb-10 p-5 rounded bg-paper-light border border-warm-parchment">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-warm-parchment">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-brass" />
              <h3 className="font-serif text-sm font-bold text-ink">
                Featured {categoryInfo.name} Brands &amp; Publishers (20 Houses)
              </h3>
            </div>
            <span className="text-xs text-ink-muted">50 items per brand</span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categoryBrands.map((b) => (
              <Link
                key={b.id}
                to={`/brand/${b.slug}`}
                className="flex-shrink-0 px-3 py-1.5 rounded bg-paper border border-warm-parchment hover:border-brass text-xs font-medium text-ink hover:text-forest transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                <span>{b.name}</span>
                <ArrowRight className="w-3 h-3 text-brass" />
              </Link>
            ))}
          </div>
        </div>

        {/* 4. Products Grid + Filter Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-4 sticky top-24">
            <CategoryFilterSidebar
              filterState={filterState}
              onFilterChange={handleFilterUpdate}
              onResetFilters={handleResetFilters}
              availableSubcategories={categoryInfo.subcategories}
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

          {isMobileFilterOpen && (
            <div className="lg:hidden col-span-1 mb-6">
              <CategoryFilterSidebar
                filterState={filterState}
                onFilterChange={handleFilterUpdate}
                onResetFilters={handleResetFilters}
                availableSubcategories={categoryInfo.subcategories}
                totalResultsCount={filteredProducts.length}
              />
            </div>
          )}

          {/* Right Column: Catalog Grid */}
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
                <label htmlFor="category-sort" className="text-xs text-ink-muted font-sans whitespace-nowrap">
                  Sort By:
                </label>
                <select
                  id="category-sort"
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
                title={`No ${categoryInfo.name} Listings Match Your Filters`}
                description="Try adjusting your subcategory selection, price boundaries, or reset all active filters."
                actionText="Reset Category Filters"
                onAction={handleResetFilters}
              />
            )}

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 400, behavior: 'smooth' });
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
