import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PenTool, Sparkles } from 'lucide-react';
import { getProductsByCategory } from '../../data/productCatalog';
import { ProductCard } from '../common/ProductCard';
import { ProductQuickView } from '../common/ProductQuickView';
import type { Product } from '../../types/product';

export const StationeryStudio: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const officeProducts = getProductsByCategory('office-supplies').slice(0, 8);

  return (
    <section className="py-16 sm:py-20 bg-paper border-b border-warm-parchment relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-warm-parchment">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="editorial-tag text-brass-dark">Section 06 &bull; The Executive Desk</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-sans font-bold text-ink bg-brass/25 px-2 py-0.5 rounded">
                <Sparkles className="w-3 h-3 text-brass-dark" /> Fine Writing &amp; Workspace
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              The Stationery Studio
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              Elevate the daily desk ritual with precision rollerballs, archival leatherbound 
              dot-grid registers, brass desk caddies, and bespoke paper craft from Parker, 
              Faber-Castell, Kokuyo, and Paperkraft.
            </p>
          </div>

          <Link
            to="/category/office-supplies"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
          >
            <span>Explore 1,000 Studio Items</span>
            <ArrowRight className="w-4 h-4 text-brass" />
          </Link>
        </div>

        {/* Studio Editorial Hero Ribbon */}
        <div className="mb-10 p-6 sm:p-8 rounded bg-forest text-paper-warm flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-book">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=800&auto=format&fit=crop"
              alt="Stationery desk"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-xl">
            <span className="editorial-tag text-brass block mb-1">The Craft of the Written Word</span>
            <h3 className="font-serif text-2xl font-bold text-paper mb-2">
              Where Tangible Ink Meets Intellectual Clarity
            </h3>
            <p className="text-xs text-paper/80 font-sans leading-relaxed">
              Every stroke of a balanced fountain pen across 100gsm cotton paper creates a 
              permanent testament to your thoughts. Experience the curated excellence of Europe 
              and Japan’s most revered writing houses.
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0 flex items-center gap-3">
            <Link
              to="/category/office-supplies?sub=Pens%20%26%20Pencils"
              className="px-5 py-2.5 bg-brass text-ink rounded font-serif text-xs font-bold hover:bg-brass-light transition-colors flex items-center gap-1.5"
            >
              <PenTool className="w-3.5 h-3.5" /> Luxury Pens &amp; Nibs
            </Link>
            <Link
              to="/category/office-supplies?sub=Notebooks%20%26%20Registers"
              className="px-5 py-2.5 bg-forest-light border border-brass/40 text-paper rounded font-serif text-xs font-semibold hover:bg-forest-surface transition-colors"
            >
              Archival Journals
            </Link>
          </div>
        </div>

        {/* 8 Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {officeProducts.map((product) => (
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
