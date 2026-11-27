import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, GraduationCap, Briefcase, School, Palette } from 'lucide-react';
import { CATEGORIES_LIST } from '../../data/categories';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  books: <BookOpen className="w-5 h-5 text-terracotta" />,
  'educational-materials': <GraduationCap className="w-5 h-5 text-forest" />,
  'office-supplies': <Briefcase className="w-5 h-5 text-brass" />,
  'school-products': <School className="w-5 h-5 text-sage-dark" />,
  'art-supplies': <Palette className="w-5 h-5 text-ink" />,
};

export const CategoryShowcase: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-paper border-b border-warm-parchment relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-warm-parchment">
          <div>
            <span className="editorial-tag text-forest block mb-1">Section 02 &bull; The Master Spectrum</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Curated Category Showcase
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              Five distinguished disciplines of learning, scribing, and creation—each housing 
              1,000 verified listings across 20 specialized global makers.
            </p>
          </div>
          <Link
            to="/explore"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-forest hover:text-brass transition-colors"
          >
            <span>Explore All 5 Master Curation Directories</span>
            <ArrowRight className="w-4 h-4 text-brass" />
          </Link>
        </div>

        {/* Five Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {CATEGORIES_LIST.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col bg-paper-light rounded border border-warm-parchment hover:border-brass/70 shadow-book hover:shadow-book-hover transition-all duration-300 overflow-hidden"
            >
              {/* Category Image with Overlay */}
              <div className="relative aspect-[3/4] overflow-hidden bg-paper">
                <img
                  src={category.heroImage}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

                {/* Top Discipline Tag */}
                <div className="absolute top-3 left-3 bg-paper/90 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] font-sans font-bold uppercase tracking-widest text-ink flex items-center gap-1.5 shadow-sm">
                  {CATEGORY_ICONS[category.id]}
                  <span>{category.name}</span>
                </div>

                {/* Bottom Overlay Content */}
                <div className="absolute bottom-3 left-3 right-3 text-paper">
                  <span className="text-[10px] text-brass-light font-mono block">
                    1,000 Items &bull; 20 Brands
                  </span>
                  <h3 className="font-serif text-lg font-bold leading-tight mt-0.5">
                    {category.name}
                  </h3>
                </div>
              </div>

              {/* Bottom Details & Subcategory Sneak Peek */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-paper">
                <div>
                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-2 mb-3">
                    {category.subtitle}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-warm-parchment/60">
                    <span className="text-[10px] font-mono text-ink-muted/80 block uppercase tracking-wider">
                      Featured Focus:
                    </span>
                    <ul className="text-xs text-ink space-y-0.5">
                      {category.subcategories.slice(0, 3).map((sub, i) => (
                        <li key={i} className="truncate text-ink-muted hover:text-forest transition-colors">
                          &bull; {sub}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  to={`/category/${category.id}`}
                  className="mt-4 pt-3 border-t border-warm-parchment flex items-center justify-between text-xs font-serif font-bold text-forest group-hover:text-brass transition-colors"
                >
                  <span>Open Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
