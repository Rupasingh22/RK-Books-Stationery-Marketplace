import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import { getBestsellers } from '../../data/productCatalog';
import { ProductCard } from '../common/ProductCard';
import { ProductQuickView } from '../common/ProductQuickView';
import type { Product } from '../../types/product';

export const BestsellingBooks: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Get books with bestseller badge
  const bestsellers = getBestsellers(8);

  return (
    <section className="py-16 sm:py-20 bg-paper border-b border-warm-parchment relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-warm-parchment">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="editorial-tag text-forest">Section 04 &bull; Readers’ Benchmarks</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold text-brass bg-ink px-2 py-0.5 rounded">
                <Trophy className="w-3 h-3" /> The RK Top Selections
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Bestselling Books &amp; Master Works
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              The volumes commanding conversations in university halls, literary salons, 
              and executive studies worldwide.
            </p>
          </div>

          <Link
            to="/explore?sort=featured"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
          >
            <span>View All Bestsellers</span>
            <ArrowRight className="w-4 h-4 text-brass" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>

        {/* Quick View Modal */}
        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />

      </div>
    </section>
  );
};
