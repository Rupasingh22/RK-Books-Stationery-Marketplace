import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, X, Quote } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../../data/readingJournal';
import type { JournalArticle } from '../../data/readingJournal';
import { motion, AnimatePresence } from 'framer-motion';

export const EditorialJournal: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-paper-light border-b border-warm-parchment relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-warm-parchment">
          <div>
            <span className="editorial-tag text-terracotta block mb-1">
              Section 09 &bull; The Literary Gazette
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Editorial Journal &amp; Reading Inspiration
            </h2>
            <p className="text-sm text-ink-muted font-sans mt-1 max-w-xl">
              Thought leadership, bibliographic essays, the neuroscience of cursive writing, 
              and studio insights curated for discerning bibliophiles and creators.
            </p>
          </div>

          <span className="text-xs text-ink-muted font-sans mt-2 md:mt-0">
            Curated by RK Editorial Board &bull; Updated Bi-Weekly
          </span>
        </div>

        {/* 4 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group cursor-pointer flex flex-col sm:flex-row bg-paper rounded border border-warm-parchment hover:border-brass/70 shadow-book hover:shadow-book-hover transition-all duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden relative bg-paper-warm">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-sans font-bold uppercase tracking-wider bg-ink/80 text-paper">
                  {article.category}
                </span>
              </div>

              {/* Text */}
              <div className="sm:w-3/5 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-ink-muted mb-1.5 font-sans">
                    <span>{article.date}</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brass" /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-ink group-hover:text-forest transition-colors leading-snug mb-2 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-ink-muted font-sans line-clamp-3 leading-relaxed mb-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-warm-parchment/70 flex items-center justify-between text-xs font-serif font-bold text-forest group-hover:text-brass transition-colors">
                  <span>Read Full Essay</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Read Full Article Modal */}
        <AnimatePresence>
          {activeArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-2xl bg-paper rounded shadow-2xl border border-warm-parchment max-h-[85vh] overflow-y-auto p-6 sm:p-8"
              >
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-warm-parchment/70 text-ink-muted hover:text-ink hover:bg-warm-parchment transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-ink-muted font-sans">
                    <span className="editorial-tag text-brass-dark">{activeArticle.category}</span>
                    <span>&bull;</span>
                    <span>{activeArticle.date}</span>
                    <span>&bull;</span>
                    <span>{activeArticle.readTime}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-tight">
                    {activeArticle.title}
                  </h2>

                  <p className="text-sm font-serif italic text-forest">
                    {activeArticle.subtitle}
                  </p>

                  <div className="relative aspect-[16/8] rounded overflow-hidden border border-warm-parchment my-4">
                    <img
                      src={activeArticle.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Article content */}
                  <div className="space-y-4 text-sm text-ink-muted font-sans leading-relaxed pt-2">
                    {activeArticle.content.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {/* Pull Quote */}
                  <div className="p-4 rounded bg-warm-parchment/40 border-l-4 border-brass my-6">
                    <Quote className="w-5 h-5 text-brass mb-1" />
                    <p className="font-serif text-base italic text-ink font-semibold">
                      &ldquo;{activeArticle.quote}&rdquo;
                    </p>
                    <span className="block text-xs text-brass-dark font-sans uppercase tracking-wider mt-2">
                      — {activeArticle.author}, {activeArticle.authorRole}
                    </span>
                  </div>

                  <div className="pt-4 border-t border-warm-parchment flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(null)}
                      className="px-5 py-2 bg-ink text-paper rounded text-xs font-semibold hover:bg-forest transition-colors"
                    >
                      Close Reading Window
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
