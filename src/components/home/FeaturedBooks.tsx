import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getProductsByCategory } from '../../data/productCatalog';
import { ProductCard } from '../common/ProductCard';
import { ProductQuickView } from '../common/ProductQuickView';
import type { Product } from '../../types/product';

const BOOK_FOCUS_TABS = [
  'All Books',
  'Academic Books',
  'Fiction & Non-Fiction',
  'Competitive Exam Books',
  'Children’s Books',
  'Novels & Literature'
];

export const FeaturedBooks: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All Books');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const allBooks = getProductsByCategory('books');

  const filteredBooks = activeTab === 'All Books'
    ? allBooks.slice(0, 8)
    : allBooks.filter(b => b.subcategory.toLowerCase().includes(activeTab.toLowerCase().split(' ')[0])).slice(0, 8);

  return (
    <section className="py-16 sm:py-20 bg-paper-light border-b border-warm-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-warm-parchment">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="editorial-tag text-terracotta">Section 03 &bull; Literary &amp; Academic Heritage</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Featured Book Collections
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              From landmark academic monographs to immortal fiction, competitive entrance prep, 
              and treasured children’s classics from Penguin, Oxford, Cambridge, and Bloomsbury.
            </p>
          </div>

          <Link
            to="/category/books"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
          >
            <span>Browse Complete 1,000 Book Catalog</span>
            <ArrowRight className="w-4 h-4 text-brass" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {BOOK_FOCUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded text-xs font-sans font-semibold tracking-wide whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'bg-ink text-paper shadow-sm'
                  : 'bg-paper border border-warm-parchment text-ink-muted hover:text-ink hover:bg-warm-parchment/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map((product) => (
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

        {/* Curated Editorial Callout Banner */}
        <div className="mt-12 p-6 rounded bg-paper-warm/40 border border-warm-parchment flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest text-brass flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-ink">
                Specialized Academic &amp; University Institutional Sourcing
              </h4>
              <p className="text-xs text-ink-muted">
                Looking to outfit an institution, department library, or competitive study cell?
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="px-5 py-2.5 bg-paper text-ink border border-brass/60 rounded text-xs font-semibold hover:bg-forest hover:text-paper transition-colors whitespace-nowrap"
          >
            Request Institutional Reading List
          </Link>
        </div>

      </div>
    </section>
  );
};
