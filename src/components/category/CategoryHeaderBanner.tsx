import React from 'react';
import type { CategoryInfo } from '../../types/product';
import { BookOpen, Layers, Award, Sparkles } from 'lucide-react';

interface CategoryHeaderBannerProps {
  category: CategoryInfo;
}

export const CategoryHeaderBanner: React.FC<CategoryHeaderBannerProps> = ({ category }) => {
  return (
    <div className="relative rounded overflow-hidden border border-warm-parchment shadow-book mb-8 bg-paper">
      {/* Background Hero Image with Rich Editorial Mask */}
      <div className="relative min-h-[260px] md:min-h-[300px] flex items-center p-6 sm:p-10">
        <img
          src={category.heroImage}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/40" />

        {/* Content Container */}
        <div className="relative z-10 max-w-2xl text-paper space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-forest/80 border border-brass/40 text-brass-light text-xs font-sans tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-brass" />
            <span className="uppercase font-bold tracking-wider">The Curation Archive</span>
            <span>&bull;</span>
            <span>{category.name}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-paper leading-tight">
            {category.name}
          </h1>

          <p className="font-serif italic text-base sm:text-lg text-brass-light leading-snug">
            {category.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-paper/80 font-sans leading-relaxed line-clamp-3">
            {category.description}
          </p>

          {/* Stats Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-paper/90 font-sans">
            <div className="flex items-center gap-1.5 bg-paper/10 backdrop-blur-xs px-3 py-1.5 rounded border border-paper/15">
              <Layers className="w-3.5 h-3.5 text-brass" />
              <span><strong>1,000</strong> Verified Listings</span>
            </div>
            <div className="flex items-center gap-1.5 bg-paper/10 backdrop-blur-xs px-3 py-1.5 rounded border border-paper/15">
              <Award className="w-3.5 h-3.5 text-brass" />
              <span><strong>20</strong> Specialized Global Makers</span>
            </div>
            <div className="flex items-center gap-1.5 bg-paper/10 backdrop-blur-xs px-3 py-1.5 rounded border border-paper/15">
              <BookOpen className="w-3.5 h-3.5 text-brass" />
              <span><strong>12</strong> Curated Subcategories</span>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Quote Footnote */}
      <div className="bg-paper-warm/70 px-6 py-3 border-t border-warm-parchment flex flex-col sm:flex-row items-center justify-between text-xs text-ink-muted">
        <span className="font-serif italic">
          &ldquo;{category.editorialQuote.quote}&rdquo;
        </span>
        <span className="text-[10px] font-sans uppercase tracking-widest text-forest font-bold mt-1 sm:mt-0">
          — {category.editorialQuote.author}
        </span>
      </div>
    </div>
  );
};
