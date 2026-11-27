import React, { useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProductCard } from '../components/common/ProductCard';
import { ProductQuickView } from '../components/common/ProductQuickView';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { getBrandBySlug, BRANDS_BY_CATEGORY } from '../data/brands';
import { getProductsByBrand, filterAndSortProducts } from '../data/productCatalog';
import type { Product, FilterState } from '../types/product';
import { Award, Globe, Calendar, ArrowRight, ArrowUpDown, Sparkles } from 'lucide-react';

const ITEMS_PER_PAGE = 24;

export const BrandPage: React.FC = () => {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const brand = brandSlug ? getBrandBySlug(brandSlug) : undefined;
  if (!brand) {
    return <Navigate to="/explore" replace />;
  }

  const allBrandProducts = useMemo(() => getProductsByBrand(brand.id), [brand.id]);
  const sisterBrands = useMemo(() => {
    return (BRANDS_BY_CATEGORY[brand.categoryId] || []).filter((b) => b.id !== brand.id).slice(0, 6);
  }, [brand]);

  // Subcategory filter within brand
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<FilterState['sortBy']>('featured');

  // Available subcategories among these 50 products
  const availableSubcategories = useMemo(() => {
    const subs = new Set<string>();
    allBrandProducts.forEach((p) => subs.add(p.subcategory));
    return Array.from(subs);
  }, [allBrandProducts]);

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(allBrandProducts, {
      subcategory: selectedSubcategory,
      sortBy,
    });
  }, [allBrandProducts, selectedSubcategory, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Explore', link: '/explore' },
              { label: brand.categoryName, link: `/category/${brand.categoryId}` },
              { label: brand.name },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Brand Master Editorial Showcase Banner */}
        <div className="relative rounded overflow-hidden border border-warm-parchment shadow-book mb-10 bg-paper">
          <div className="relative min-h-[280px] md:min-h-[320px] flex items-center p-6 sm:p-10">
            <img
              src={brand.bannerImage}
              alt={brand.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/85 to-ink/40" />

            {/* Banner Text Container */}
            <div className="relative z-10 max-w-2xl text-paper space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-forest/80 border border-brass/40 text-brass-light text-xs font-sans tracking-wide">
                <Award className="w-3.5 h-3.5 text-brass" />
                <span className="uppercase font-bold tracking-wider">Heritage Brand Showcase</span>
                <span>&bull;</span>
                <span>{brand.categoryName}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-paper leading-tight">
                {brand.name}
              </h1>

              <p className="font-serif italic text-base sm:text-lg text-brass-light">
                &ldquo;{brand.tagline}&rdquo;
              </p>

              <p className="text-xs sm:text-sm text-paper/80 font-sans leading-relaxed">
                {brand.description}
              </p>

              {/* Provenance Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-paper/90 font-sans">
                <div className="flex items-center gap-1.5 bg-paper/10 backdrop-blur-xs px-3 py-1.5 rounded border border-paper/15">
                  <Globe className="w-3.5 h-3.5 text-brass" />
                  <span>Origin: <strong>{brand.country}</strong></span>
                </div>
                {brand.founded && (
                  <div className="flex items-center gap-1.5 bg-paper/10 backdrop-blur-xs px-3 py-1.5 rounded border border-paper/15">
                    <Calendar className="w-3.5 h-3.5 text-brass" />
                    <span>Established: <strong>{brand.founded}</strong></span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 bg-paper/10 backdrop-blur-xs px-3 py-1.5 rounded border border-paper/15">
                  <Sparkles className="w-3.5 h-3.5 text-brass" />
                  <span>Curated Catalogue: <strong>50 Verified Items</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Specialties Footnote */}
          <div className="bg-paper-warm/60 px-6 py-3 border-t border-warm-parchment flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-ink">Specialties &amp; Imprints:</span>
            {brand.specialties.map((spec, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 rounded bg-paper border border-warm-parchment text-ink-muted"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Filter & Sorting Control Bar */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded bg-paper-light border border-warm-parchment">
          {/* Subcategory Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setSelectedSubcategory('all');
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedSubcategory === 'all'
                  ? 'bg-ink text-paper'
                  : 'bg-paper border border-warm-parchment text-ink-muted hover:text-ink'
              }`}
            >
              All {brand.name} ({allBrandProducts.length})
            </button>
            {availableSubcategories.map((sub, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setSelectedSubcategory(sub);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedSubcategory === sub
                    ? 'bg-forest text-paper'
                    : 'bg-paper border border-warm-parchment text-ink-muted hover:text-ink'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted" />
            <label htmlFor="brand-sort" className="text-xs text-ink-muted font-sans whitespace-nowrap">
              Sort By:
            </label>
            <select
              id="brand-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as any);
                setCurrentPage(1);
              }}
              className="bg-paper border border-warm-parchment rounded px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-forest font-sans"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="newest">Newest Editions</option>
            </select>
          </div>
        </div>

        {/* 50 Products Grid */}
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
            title="No Products Found in This Subcategory"
            description="Try selecting 'All' to view all 50 curated items from this brand."
            actionText="View All Items"
            onAction={() => setSelectedSubcategory('all')}
          />
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => {
            setCurrentPage(page);
            window.scrollTo({ top: 380, behavior: 'smooth' });
          }}
        />

        {/* Sister Brands Showcase Ribbon */}
        {sisterBrands.length > 0 && (
          <div className="mt-16 pt-10 border-t border-warm-parchment">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg font-bold text-ink">
                Other Esteemed {brand.categoryName} Publishers &amp; Makers
              </h3>
              <Link
                to={`/category/${brand.categoryId}`}
                className="text-xs font-serif font-bold text-forest hover:text-brass flex items-center gap-1"
              >
                View All 20 {brand.categoryName} Brands <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {sisterBrands.map((sb) => (
                <Link
                  key={sb.id}
                  to={`/brand/${sb.slug}`}
                  className="p-3 rounded bg-paper-light border border-warm-parchment hover:border-brass transition-colors text-center group"
                >
                  <span className="font-serif text-xs font-bold text-ink group-hover:text-forest block truncate">
                    {sb.name}
                  </span>
                  <span className="text-[10px] text-ink-muted block mt-0.5 truncate">
                    {sb.country}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
