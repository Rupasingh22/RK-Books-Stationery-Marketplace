import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Award, Sparkles } from 'lucide-react';
import { BRANDS_DATA } from '../../data/brands';
import type { CategoryId } from '../../types/product';

const CATEGORY_FILTER_OPTIONS: { label: string; value: CategoryId | 'all' }[] = [
  { label: 'All 100 Heritage Houses', value: 'all' },
  { label: 'Publishing (20)', value: 'books' },
  { label: 'Office & Scribing (20)', value: 'office-supplies' },
  { label: 'Educational Pedagogy (20)', value: 'educational-materials' },
  { label: 'School Gear (20)', value: 'school-products' },
  { label: 'Fine Arts (20)', value: 'art-supplies' },
];

export const PublishersBrands: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<CategoryId | 'all'>('all');

  const displayedBrands = selectedFilter === 'all'
    ? BRANDS_DATA.slice(0, 16)
    : BRANDS_DATA.filter((b) => b.categoryId === selectedFilter).slice(0, 16);

  return (
    <section className="py-16 sm:py-20 bg-paper border-b border-warm-parchment relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-warm-parchment">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="editorial-tag text-forest">Section 08 &bull; Pedigree &amp; Provenance</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold text-ink bg-warm-parchment px-2 py-0.5 rounded">
                <Award className="w-3 h-3 text-brass" /> 100 Global Houses
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Featured Publishers &amp; Heritage Makers
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              We partner directly with twenty specialized makers per discipline—each possessing 
              its own dedicated dynamic brand showcase and 50 curated items.
            </p>
          </div>

          <Link
            to="/explore"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
          >
            <span>Explore All 100 Brand Showcases</span>
            <ArrowRight className="w-4 h-4 text-brass" />
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {CATEGORY_FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSelectedFilter(opt.value)}
              className={`px-4 py-2 rounded text-xs font-sans font-semibold tracking-wide whitespace-nowrap transition-colors ${
                selectedFilter === opt.value
                  ? 'bg-forest text-paper shadow-sm'
                  : 'bg-paper-light border border-warm-parchment text-ink-muted hover:text-ink hover:bg-warm-parchment/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Brand Showcase Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayedBrands.map((brand) => (
            <Link
              key={brand.id}
              to={`/brand/${brand.slug}`}
              className="group flex flex-col bg-paper-light rounded border border-warm-parchment hover:border-brass/70 shadow-book hover:shadow-book-hover transition-all duration-300 overflow-hidden"
            >
              {/* Brand Banner Thumbnail */}
              <div className="relative h-28 overflow-hidden bg-paper">
                <img
                  src={brand.bannerImage}
                  alt={brand.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[10px] font-sans font-bold uppercase tracking-wider text-brass-light">
                  {brand.country} {brand.founded && `&bull; Est. ${brand.founded}`}
                </span>
              </div>

              {/* Brand Info Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base font-bold text-ink group-hover:text-forest transition-colors leading-tight">
                    {brand.name}
                  </h3>
                  <span className="text-[11px] text-ink-muted block mt-0.5">
                    {brand.categoryName} &bull; 50 Curated Items
                  </span>
                  <p className="text-xs text-ink-muted/90 font-sans line-clamp-2 mt-2 leading-relaxed">
                    {brand.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-warm-parchment/70 flex items-center justify-between text-xs font-serif font-bold text-forest group-hover:text-brass transition-colors">
                  <span>Explore Brand Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
