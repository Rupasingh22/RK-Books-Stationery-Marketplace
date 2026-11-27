import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Brush, Check } from 'lucide-react';
import { getProductsByCategory } from '../../data/productCatalog';
import { ProductCard } from '../common/ProductCard';
import { ProductQuickView } from '../common/ProductQuickView';
import type { Product } from '../../types/product';

export const ArtCreativity: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const artProducts = getProductsByCategory('art-supplies').slice(0, 8);

  const mediums = [
    { name: 'Artists’ Watercolors', count: 'Winsor & Newton, Schmincke, Sennelier' },
    { name: 'Heavy Body Acrylics', count: 'Liquitex, Golden Artist Colors' },
    { name: 'Pure Cotton Papers', count: 'Arches 300gsm, Strathmore 500 Series' },
    { name: 'Illustrator Fineliners', count: 'Sakura Pigma Micron, Copic, Tombow' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-paper-light border-b border-warm-parchment relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-warm-parchment">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="editorial-tag text-ink">Section 07 &bull; The Atelier</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold text-ink bg-warm-parchment px-2 py-0.5 rounded">
                <Palette className="w-3 h-3 text-terracotta" /> Master Pigments &amp; Surfaces
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Art &amp; Creativity Corner
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              Visual storytelling with museum-grade single pigments, cylinder-moulded 
              French cotton papers, Kolinsky sable filaments, and graphic alcohol markers.
            </p>
          </div>

          <Link
            to="/category/art-supplies"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
          >
            <span>Explore 1,000 Fine Art Materials</span>
            <ArrowRight className="w-4 h-4 text-brass" />
          </Link>
        </div>

        {/* Mediums Spectrum Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {mediums.map((m, idx) => (
            <div
              key={idx}
              className="p-4 rounded bg-paper border border-warm-parchment hover:border-brass transition-colors shadow-sm"
            >
              <div className="flex items-center gap-2 mb-1 text-ink font-serif font-bold text-sm">
                <Brush className="w-4 h-4 text-brass flex-shrink-0" />
                <span>{m.name}</span>
              </div>
              <p className="text-xs text-ink-muted font-sans">{m.count}</p>
            </div>
          ))}
        </div>

        {/* 8 Art Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {artProducts.map((product) => (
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
