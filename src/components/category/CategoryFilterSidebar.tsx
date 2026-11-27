import React from 'react';
import type { FilterState, CategoryId } from '../../types/product';
import { CATEGORIES_LIST } from '../../data/categories';
import { BRANDS_DATA } from '../../data/brands';
import { Filter, RotateCcw, Check, Star } from 'lucide-react';

interface CategoryFilterSidebarProps {
  filterState: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
  availableSubcategories?: string[];
  totalResultsCount: number;
}

export const CategoryFilterSidebar: React.FC<CategoryFilterSidebarProps> = ({
  filterState,
  onFilterChange,
  onResetFilters,
  availableSubcategories,
  totalResultsCount,
}) => {
  // Filter brands based on selected category if category is not 'all'
  const relevantBrands = filterState.categoryId === 'all'
    ? BRANDS_DATA
    : BRANDS_DATA.filter((b) => b.categoryId === filterState.categoryId);

  const subcats = availableSubcategories || (
    filterState.categoryId !== 'all'
      ? CATEGORIES_LIST.find((c) => c.id === filterState.categoryId)?.subcategories || []
      : []
  );

  return (
    <aside className="w-full bg-paper rounded border border-warm-parchment p-5 shadow-sm space-y-6">
      {/* Header with Results Count & Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-warm-parchment">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-forest" />
          <h3 className="font-serif text-sm font-bold text-ink">Catalog Filters</h3>
        </div>
        <button
          type="button"
          onClick={onResetFilters}
          className="text-[11px] text-ink-muted hover:text-terracotta flex items-center gap-1 font-sans"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div className="text-xs text-forest font-semibold font-sans">
        Showing {totalResultsCount.toLocaleString('en-IN')} Matching Items
      </div>

      {/* 1. Category Filter */}
      <div className="space-y-2">
        <span className="editorial-tag text-ink-muted block">Discipline</span>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onFilterChange({ categoryId: 'all', subcategory: 'all', brandId: 'all' })}
            className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
              filterState.categoryId === 'all'
                ? 'bg-ink text-paper font-semibold'
                : 'text-ink-muted hover:bg-warm-parchment/60 hover:text-ink'
            }`}
          >
            <span>All Categories</span>
            <span className="text-[10px] opacity-70">5,000</span>
          </button>

          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onFilterChange({ categoryId: cat.id, subcategory: 'all' })}
              className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
                filterState.categoryId === cat.id
                  ? 'bg-forest text-paper font-semibold'
                  : 'text-ink-muted hover:bg-warm-parchment/60 hover:text-ink'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <span className="text-[10px] opacity-70">1,000</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Subcategory Filter */}
      {subcats.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-warm-parchment/70">
          <span className="editorial-tag text-ink-muted block">Subcategory</span>
          <div className="max-h-48 overflow-y-auto pr-1 space-y-1">
            <button
              type="button"
              onClick={() => onFilterChange({ subcategory: 'all' })}
              className={`w-full text-left px-2 py-1 rounded text-xs ${
                filterState.subcategory === 'all'
                  ? 'font-bold text-forest bg-warm-parchment/70'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              All Subcategories
            </button>
            {subcats.map((sub, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onFilterChange({ subcategory: sub })}
                className={`w-full text-left px-2 py-1 rounded text-xs truncate block ${
                  filterState.subcategory === sub
                    ? 'font-bold text-forest bg-warm-parchment/70'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. Brands Filter */}
      <div className="space-y-2 pt-3 border-t border-warm-parchment/70">
        <span className="editorial-tag text-ink-muted block">Publisher &bull; Brand</span>
        <div className="max-h-48 overflow-y-auto pr-1 space-y-1">
          <button
            type="button"
            onClick={() => onFilterChange({ brandId: 'all' })}
            className={`w-full text-left px-2 py-1 rounded text-xs ${
              filterState.brandId === 'all'
                ? 'font-bold text-forest bg-warm-parchment/70'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            All Brands &amp; Publishers
          </button>
          {relevantBrands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => onFilterChange({ brandId: b.id })}
              className={`w-full text-left px-2 py-1 rounded text-xs truncate block ${
                filterState.brandId === b.id
                  ? 'font-bold text-forest bg-warm-parchment/70'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Price Filter */}
      <div className="space-y-2 pt-3 border-t border-warm-parchment/70">
        <span className="editorial-tag text-ink-muted block">Price Range (₹)</span>
        <div className="flex items-center gap-2 text-xs">
          <input
            type="number"
            min="0"
            max="10000"
            value={filterState.minPrice || ''}
            onChange={(e) => onFilterChange({ minPrice: Number(e.target.value) || 0 })}
            placeholder="Min ₹"
            className="w-1/2 p-1.5 rounded border border-warm-parchment bg-paper-light text-ink text-xs focus:outline-none focus:border-forest"
          />
          <span className="text-ink-muted">-</span>
          <input
            type="number"
            min="0"
            max="10000"
            value={filterState.maxPrice || ''}
            onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) || 0 })}
            placeholder="Max ₹"
            className="w-1/2 p-1.5 rounded border border-warm-parchment bg-paper-light text-ink text-xs focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      {/* 5. In Stock Only & Rating Filter */}
      <div className="space-y-3 pt-3 border-t border-warm-parchment/70">
        <label className="flex items-center gap-2 cursor-pointer text-xs text-ink font-medium select-none">
          <input
            type="checkbox"
            checked={filterState.inStockOnly}
            onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
            className="rounded border-warm-parchment text-forest focus:ring-forest"
          />
          <span>In Stock Only</span>
        </label>

        <div>
          <span className="editorial-tag text-ink-muted block mb-1.5">Minimum Rating</span>
          <div className="flex gap-1.5">
            {[4.0, 4.5, 4.8].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() =>
                  onFilterChange({
                    ratingFilter: filterState.ratingFilter === r ? 0 : r,
                  })
                }
                className={`px-2 py-1 rounded text-[11px] font-sans flex items-center gap-1 border transition-colors ${
                  filterState.ratingFilter === r
                    ? 'bg-brass text-ink font-bold border-brass'
                    : 'bg-paper border-warm-parchment text-ink-muted hover:text-ink'
                }`}
              >
                <Star className="w-3 h-3 fill-current" /> {r}+
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
