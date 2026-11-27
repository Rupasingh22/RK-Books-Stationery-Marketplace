import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
  Quote,
  CheckCircle2,
  Compass,
  HeartHandshake
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ABOUT_SECTIONS } from '../data/aboutData';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About RK Marketplace' }]} />
        </div>
      </div>

      {/* SECTION 1: About RK Books & Stationery (Editorial Hero Presentation) */}
      <section className="py-16 sm:py-20 border-b border-warm-parchment relative overflow-hidden bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="editorial-tag text-forest">
                &bull; {ABOUT_SECTIONS.aboutBrand.badge}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight">
                {ABOUT_SECTIONS.aboutBrand.title}
              </h1>
              <p className="font-serif italic text-lg text-brass-dark">
                {ABOUT_SECTIONS.aboutBrand.subtitle}
              </p>
              <div className="space-y-4 text-sm text-ink-muted font-sans leading-relaxed">
                {ABOUT_SECTIONS.aboutBrand.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="pt-2 space-y-2">
                {ABOUT_SECTIONS.aboutBrand.highlights?.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-semibold text-ink">
                    <CheckCircle2 className="w-4 h-4 text-brass flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded overflow-hidden shadow-book-hover border-2 border-warm-parchment">
                <img
                  src={ABOUT_SECTIONS.aboutBrand.image}
                  alt="RK Books & Stationery heritage"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-paper">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-brass block">
                    Curated Since 1984
                  </span>
                  <p className="font-serif text-base font-bold">A Sanctuary of Letters &amp; Fine Tools</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Brand Story */}
      <section className="py-16 bg-paper border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[4/3] rounded overflow-hidden border border-warm-parchment shadow-book">
                <img
                  src={ABOUT_SECTIONS.brandStory.image}
                  alt="Brand Story"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <span className="editorial-tag text-terracotta">
                &bull; {ABOUT_SECTIONS.brandStory.badge}
              </span>
              <h2 className="font-serif text-3xl font-bold text-ink">
                {ABOUT_SECTIONS.brandStory.title}
              </h2>
              <p className="font-serif italic text-base text-forest">
                {ABOUT_SECTIONS.brandStory.subtitle}
              </p>
              <div className="space-y-3 text-sm text-ink-muted leading-relaxed">
                {ABOUT_SECTIONS.brandStory.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {ABOUT_SECTIONS.brandStory.quote && (
                <div className="p-4 rounded bg-warm-parchment/40 border-l-4 border-brass mt-4">
                  <Quote className="w-5 h-5 text-brass mb-1" />
                  <p className="font-serif italic text-sm text-ink font-semibold">
                    &ldquo;{ABOUT_SECTIONS.brandStory.quote.text}&rdquo;
                  </p>
                  <span className="block text-[11px] text-brass-dark font-sans uppercase tracking-wider mt-1">
                    — {ABOUT_SECTIONS.brandStory.quote.author}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 & SECTION 4: Vision & Mission (Dual Split Column) */}
      <section className="py-16 bg-paper-light border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-8 rounded bg-paper border border-warm-parchment shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-full bg-forest text-brass flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="editorial-tag text-forest block">&bull; Vision</span>
              <h3 className="font-serif text-2xl font-bold text-ink">
                {ABOUT_SECTIONS.ourVision.title}
              </h3>
              <p className="font-serif italic text-sm text-brass-dark">
                {ABOUT_SECTIONS.ourVision.subtitle}
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-ink-muted leading-relaxed">
                {ABOUT_SECTIONS.ourVision.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <ul className="space-y-1.5 pt-2 text-xs text-ink font-semibold">
                {ABOUT_SECTIONS.ourVision.highlights?.map((h, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-brass font-bold">&bull;</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mission */}
            <div className="p-8 rounded bg-paper border border-warm-parchment shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-full bg-ink text-brass flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <span className="editorial-tag text-ink block">&bull; Mission</span>
              <h3 className="font-serif text-2xl font-bold text-ink">
                {ABOUT_SECTIONS.ourMission.title}
              </h3>
              <p className="font-serif italic text-sm text-forest">
                {ABOUT_SECTIONS.ourMission.subtitle}
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-ink-muted leading-relaxed">
                {ABOUT_SECTIONS.ourMission.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Our Values */}
      <section className="py-16 bg-paper border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="editorial-tag text-forest block mb-1">&bull; The Moral Code</span>
            <h2 className="font-serif text-3xl font-bold text-ink">{ABOUT_SECTIONS.ourValues.title}</h2>
            <p className="text-sm text-ink-muted font-sans mt-1">{ABOUT_SECTIONS.ourValues.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {ABOUT_SECTIONS.ourValues.paragraphs.map((val, idx) => {
              const [heading, ...desc] = val.split(': ');
              return (
                <div
                  key={idx}
                  className="p-5 rounded bg-paper-light border border-warm-parchment shadow-sm hover:border-brass transition-colors"
                >
                  <span className="font-mono text-xs text-brass-dark font-bold block mb-2">0{idx + 1}</span>
                  <h4 className="font-serif text-sm font-bold text-ink mb-1.5">{heading}</h4>
                  <p className="text-xs text-ink-muted leading-relaxed">{desc.join(': ')}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Our Product Philosophy */}
      <section className="py-16 bg-forest text-paper-warm border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="editorial-tag text-brass">
                &bull; {ABOUT_SECTIONS.productPhilosophy.badge}
              </span>
              <h2 className="font-serif text-3xl font-bold text-paper">
                {ABOUT_SECTIONS.productPhilosophy.title}
              </h2>
              <p className="font-serif italic text-base text-brass-light">
                {ABOUT_SECTIONS.productPhilosophy.subtitle}
              </p>
              <div className="space-y-3 text-sm text-paper/80 leading-relaxed font-sans">
                {ABOUT_SECTIONS.productPhilosophy.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded overflow-hidden border border-brass/40 shadow-2xl aspect-[4/3]">
                <img
                  src={ABOUT_SECTIONS.productPhilosophy.image}
                  alt="Product philosophy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Books, Learning & Creativity */}
      <section className="py-16 bg-paper border-b border-warm-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="editorial-tag text-terracotta block">
            &bull; {ABOUT_SECTIONS.learningCreativity.badge}
          </span>
          <h2 className="font-serif text-3xl font-bold text-ink">
            {ABOUT_SECTIONS.learningCreativity.title}
          </h2>
          <p className="font-serif italic text-base text-brass-dark max-w-2xl mx-auto">
            {ABOUT_SECTIONS.learningCreativity.subtitle}
          </p>
          <div className="space-y-4 text-sm text-ink-muted leading-relaxed max-w-3xl mx-auto pt-2 text-left">
            {ABOUT_SECTIONS.learningCreativity.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Quality & Customer Experience */}
      <section className="py-16 bg-paper-light border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="editorial-tag text-forest">
                &bull; {ABOUT_SECTIONS.qualityCustomer.badge}
              </span>
              <h2 className="font-serif text-3xl font-bold text-ink">
                {ABOUT_SECTIONS.qualityCustomer.title}
              </h2>
              <p className="font-serif italic text-base text-brass-dark">
                {ABOUT_SECTIONS.qualityCustomer.subtitle}
              </p>
              <div className="space-y-3 text-sm text-ink-muted leading-relaxed">
                {ABOUT_SECTIONS.qualityCustomer.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-paper rounded border border-warm-parchment shadow-sm">
                <ShieldCheck className="w-6 h-6 text-forest mb-2" />
                <h4 className="font-serif text-sm font-bold text-ink">Reinforced Guards</h4>
                <p className="text-xs text-ink-muted mt-1">Zero spine denting during dispatches.</p>
              </div>
              <div className="p-4 bg-paper rounded border border-warm-parchment shadow-sm">
                <BookOpen className="w-6 h-6 text-terracotta mb-2" />
                <h4 className="font-serif text-sm font-bold text-ink">Bibliophile Staff</h4>
                <p className="text-xs text-ink-muted mt-1">Advisory by genuine readers and artists.</p>
              </div>
              <div className="p-4 bg-paper rounded border border-warm-parchment shadow-sm">
                <Sparkles className="w-6 h-6 text-brass mb-2" />
                <h4 className="font-serif text-sm font-bold text-ink">Archival Packaging</h4>
                <p className="text-xs text-ink-muted mt-1">Acid-free buffer paper sleeves.</p>
              </div>
              <div className="p-4 bg-paper rounded border border-warm-parchment shadow-sm">
                <HeartHandshake className="w-6 h-6 text-ink mb-2" />
                <h4 className="font-serif text-sm font-bold text-ink">14-Day Guarantee</h4>
                <p className="text-xs text-ink-muted mt-1">Prompt replacements on damaged transit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Our Commitment to Readers and Learners */}
      <section className="py-16 bg-paper border-b border-warm-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="editorial-tag text-forest block">
            &bull; {ABOUT_SECTIONS.commitmentReaders.badge}
          </span>
          <h2 className="font-serif text-3xl font-bold text-ink">
            {ABOUT_SECTIONS.commitmentReaders.title}
          </h2>
          <p className="font-serif italic text-base text-brass-dark">
            {ABOUT_SECTIONS.commitmentReaders.subtitle}
          </p>
          <div className="space-y-4 text-sm text-ink-muted leading-relaxed pt-2 text-left">
            {ABOUT_SECTIONS.commitmentReaders.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Final CTA */}
      <section className="py-16 bg-ink text-paper-warm text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 space-y-5 relative z-10">
          <span className="editorial-tag text-brass block">&bull; The Invitation</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-paper">
            {ABOUT_SECTIONS.finalCTA.title}
          </h2>
          <p className="text-sm text-paper/80 font-sans leading-relaxed">
            {ABOUT_SECTIONS.finalCTA.paragraphs[0]}
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/explore"
              className="px-8 py-3.5 bg-brass text-ink rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-brass-light transition-colors shadow-sm"
            >
              Explore 5,000 Cataloged Curations
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 bg-ink-light border border-brass/40 text-paper rounded font-serif text-xs font-semibold hover:bg-forest transition-colors"
            >
              Contact Our Curators
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
