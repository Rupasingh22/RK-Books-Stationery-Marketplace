import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Sparkles, Compass } from 'lucide-react';
import { TypingHeadline } from '../common/TypingHeadline';

export const HeroExperience: React.FC = () => {
  return (
    <section className="relative bg-paper-light border-b border-warm-parchment overflow-hidden pt-8 pb-16 lg:py-20">
      {/* Subtle paper grain texture and decorative architectural background accents */}
      <div className="absolute inset-0 bg-subtle-paper opacity-60 pointer-events-none" />
      <div className="absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-brass/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-forest/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left: Asymmetric Editorial Typography & Action (Col 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Editorial Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-warm-parchment/70 border border-warm-parchment text-ink text-xs font-sans tracking-wide"
            >
              <Sparkles className="w-3.5 h-3.5 text-brass" />
              <span className="font-semibold text-forest">The Definitive International Marketplace</span>
              <span className="text-ink-muted">&bull; 5,000 Cataloged Curations</span>
            </motion.div>

            {/* Main Editorial Headline with Character-by-Character Typing Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >

              {/* Dynamic typing headline required by Section 9 */}
              <div className="h-10 sm:h-12 flex items-center pt-2">
                <TypingHeadline
                  phrases={[
                    'A World of Stories. One Destination.',
                    'Read More. Discover More.',
                    'Where Learning Meets Creativity.',
                    'Everything for Your Ideas.',
                    'Make Every Page Count.'
                  ]}
                  className="text-lg sm:text-xl md:text-2xl font-serif font-semibold"
                  typingSpeed={70}
                  deletingSpeed={35}
                  pauseDuration={2400}
                />
              </div>
            </motion.div>

            {/* Editorial Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl font-sans"
            >
              Welcome to RK Books &amp; Stationery Marketplace. An international cultural haven 
              uniting world-renowned publishers, pedagogical resources, executive office stationery, 
              student essentials, and master-grade artist supplies into one seamless editorial destination.
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/explore"
                className="px-7 py-3.5 bg-ink text-paper rounded font-serif text-sm font-bold tracking-wide hover:bg-forest transition-colors shadow-book flex items-center gap-2 group"
              >
                <span>Explore Full Collection</span>
                <ArrowRight className="w-4 h-4 text-brass group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/category/books"
                className="px-6 py-3.5 bg-paper border border-brass/50 text-ink rounded font-serif text-sm font-semibold hover:bg-warm-parchment/60 transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-forest" />
                <span>Discover Books</span>
              </Link>
            </motion.div>

            {/* Editorial Quick Fact Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-warm-parchment/80 max-w-xl text-ink"
            >
              <div>
                <span className="font-serif text-2xl font-bold text-forest block">100+</span>
                <span className="text-xs text-ink-muted font-sans uppercase tracking-wider">
                  Heritage Brands
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-forest block">5,000</span>
                <span className="text-xs text-ink-muted font-sans uppercase tracking-wider">
                  Verified Items
                </span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-forest block">5</span>
                <span className="text-xs text-ink-muted font-sans uppercase tracking-wider">
                  Master Disciplines
                </span>
              </div>
            </motion.div>

          </div>

          {/* Right: Distinctive Asymmetric Visual Composition (Col 8-12) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Main Image: Prestigious Bookstore / Library */}
              <div className="relative aspect-[4/5] rounded shadow-book-hover overflow-hidden border-2 border-warm-parchment bg-paper">
                <img
                  src="https://images.unsplash.com/photo-1507842229451-7f01be802f06?q=80&w=1200&auto=format&fit=crop"
                  alt="RK Books & Stationery Editorial Sanctuary"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                
                {/* Floating Title Inside Primary Image */}
                <div className="absolute bottom-5 left-5 right-5 text-paper">
                  <span className="editorial-tag text-brass block mb-1">Featured Sanctuary</span>
                  <p className="font-serif text-lg font-bold">The Great Hall of Classics &amp; Modern Scholarship</p>
                </div>
              </div>

              {/* Secondary Overlapping Card: The Stationery & Art Studio */}
              <div className="absolute -bottom-8 -left-6 sm:-left-10 w-48 sm:w-56 aspect-[4/3] rounded shadow-2xl border-2 border-paper overflow-hidden hidden sm:block bg-paper-light">
                <img
                  src="https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=600&auto=format&fit=crop"
                  alt="Fine writing instruments and notebook"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3 text-paper">
                  <span className="text-[10px] font-serif uppercase tracking-wider text-brass-light block">
                    Fine Writing
                  </span>
                  <span className="text-xs font-serif font-bold truncate block">
                    Parker &bull; Faber-Castell
                  </span>
                </div>
              </div>

              {/* Floating Brass Seal Badge */}
              <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full bg-forest text-paper p-1 shadow-book-hover flex flex-col items-center justify-center text-center border-2 border-brass/60">
                <Compass className="w-5 h-5 text-brass mb-0.5" />
                <span className="text-[8px] font-sans uppercase tracking-widest font-bold text-brass-light">
                  Archival
                </span>
                <span className="text-[9px] font-serif font-bold">Curated</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
