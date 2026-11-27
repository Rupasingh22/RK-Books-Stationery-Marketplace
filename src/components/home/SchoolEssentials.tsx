import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, School, GraduationCap } from 'lucide-react';
import { getProductsByCategory } from '../../data/productCatalog';
import { ProductCard } from '../common/ProductCard';
import { ProductQuickView } from '../common/ProductQuickView';
import type { Product } from '../../types/product';

export const SchoolEssentials: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const schoolProducts = getProductsByCategory('school-products').slice(0, 4);
  const eduProducts = getProductsByCategory('educational-materials').slice(0, 4);
  const combinedEssentials = [...schoolProducts, ...eduProducts];

  return (
    <section className="py-16 sm:py-20 bg-paper-light border-b border-warm-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-warm-parchment">
          <div>
            <span className="editorial-tag text-sage-dark block mb-1">
              Section 05 &bull; The Academic Sanctuary
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              School &amp; Educational Essentials
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              Curated gear engineered for growing minds: spine-safe ergonomic campus backpacks, 
              stainless steel lunchware, self-centering geometry sets, and certified study guides.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link
              to="/category/school-products"
              className="inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
            >
              <span>School Campus</span>
              <School className="w-4 h-4 text-forest" />
            </Link>
            <span className="text-ink-muted/40">&bull;</span>
            <Link
              to="/category/educational-materials"
              className="inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
            >
              <span>Pedagogy &amp; Kits</span>
              <GraduationCap className="w-4 h-4 text-forest" />
            </Link>
          </div>
        </div>

        {/* Feature Split Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-6 relative rounded overflow-hidden aspect-[16/7] border border-warm-parchment shadow-sm group">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"
              alt="School and educational products"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-center text-paper max-w-sm">
              <span className="editorial-tag text-brass block mb-1">Campus Collections</span>
              <h3 className="font-serif text-xl font-bold mb-2">Back to School &amp; Ergonomic Comfort</h3>
              <p className="text-xs text-paper/80 mb-4 line-clamp-2">
                Wildcraft bags, Milton thermosteel hydrators, and durable student lunchboxes.
              </p>
              <Link
                to="/category/school-products"
                className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-brass-light hover:text-white"
              >
                Explore Campus Gear <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded overflow-hidden aspect-[16/7] border border-warm-parchment shadow-sm group">
            <img
              src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop"
              alt="Curriculum and laboratory materials"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/40 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-center text-paper max-w-sm">
              <span className="editorial-tag text-brass block mb-1">Pedagogic Mastery</span>
              <h3 className="font-serif text-xl font-bold mb-2">Curriculum Guides &amp; Concept Banks</h3>
              <p className="text-xs text-paper/80 mb-4 line-clamp-2">
                NCERT guides, MTG Olympiad manuals, and interactive STEM discovery kits.
              </p>
              <Link
                to="/category/educational-materials"
                className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-brass-light hover:text-white"
              >
                Explore Educational Materials <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 8 Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {combinedEssentials.map((product) => (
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
