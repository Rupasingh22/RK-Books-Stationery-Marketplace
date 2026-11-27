import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  GraduationCap,
  School,
  Briefcase,
  Palette,
  Backpack,
  Building2,
  Sparkles,
  Headphones,
  ArrowRightCircle,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SERVICES_LIST } from '../data/servicesData';
import type { ServiceItem } from '../data/servicesData';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-6 h-6 text-terracotta" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-forest" />,
  School: <School className="w-6 h-6 text-sage-dark" />,
  Briefcase: <Briefcase className="w-6 h-6 text-brass" />,
  Palette: <Palette className="w-6 h-6 text-ink" />,
  Backpack: <Backpack className="w-6 h-6 text-forest" />,
  Building2: <Building2 className="w-6 h-6 text-brass" />,
  Sparkles: <Sparkles className="w-6 h-6 text-brass-dark" />,
  Headphones: <Headphones className="w-6 h-6 text-terracotta" />,
  ArrowRightCircle: <ArrowRightCircle className="w-6 h-6 text-forest" />,
};

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Services & Institutional Solutions' }]} />
        </div>
      </div>

      {/* Services Page Header */}
      <section className="py-16 sm:py-20 bg-paper-light border-b border-warm-parchment relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="editorial-tag text-forest block mb-2">
            Institutional Sourcing &bull; Retail Concierge &bull; Campus Solutions
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight mb-4">
            Specialized Services &amp; Curation Programs
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-sans">
            From single rare-edition procurement to enterprise bulk supply agreements for 
            universities, academies, and corporate sanctuaries, discover the complete suite of RK services.
          </p>
        </div>
      </section>

      {/* 10 Professional Service Sections */}
      <div className="divide-y divide-warm-parchment">
        {SERVICES_LIST.map((service: ServiceItem, index: number) => {
          const isEven = index % 2 === 0;
          const isFinal = index === SERVICES_LIST.length - 1;

          if (isFinal) {
            // Section 10: Final CTA
            return (
              <section key={service.id} className="py-20 bg-forest text-paper-warm relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
                  <span className="editorial-tag text-brass block">Section 10 &bull; Partnership</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-paper">
                    {service.title}
                  </h2>
                  <p className="font-serif italic text-base text-brass-light">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-paper/80 leading-relaxed font-sans max-w-2xl mx-auto">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {service.capabilities.map((c, i) => (
                      <span key={i} className="px-3 py-1 bg-forest-surface border border-brass/30 text-xs rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-wrap justify-center gap-4">
                    <Link
                      to={service.ctaLink}
                      className="px-8 py-3.5 bg-brass text-ink rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-brass-light transition-colors shadow-sm"
                    >
                      {service.ctaText}
                    </Link>
                    <Link
                      to="/contact"
                      className="px-6 py-3.5 bg-forest-surface border border-brass/40 text-paper rounded font-serif text-xs font-semibold hover:bg-forest-light transition-colors"
                    >
                      Contact Institutional Desk
                    </Link>
                  </div>
                </div>
              </section>
            );
          }

          return (
            <section
              key={service.id}
              className={`py-16 sm:py-20 ${isEven ? 'bg-paper' : 'bg-paper-light'}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  
                  {/* Text Column */}
                  <div className={`lg:col-span-7 space-y-4 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-paper border border-warm-parchment shadow-sm flex items-center justify-center flex-shrink-0">
                        {SERVICE_ICONS[service.iconName]}
                      </div>
                      <span className="editorial-tag text-forest font-bold">
                        Service {service.number} &bull; Specialized Focus
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-tight">
                      {service.title}
                    </h2>

                    <p className="font-serif italic text-sm sm:text-base text-brass-dark">
                      {service.subtitle}
                    </p>

                    <p className="text-sm text-ink-muted leading-relaxed font-sans">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-ink-muted block font-bold">
                        Core Capabilities &amp; Protocols:
                      </span>
                      {service.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-ink font-medium">
                          <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Capabilities Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {service.capabilities.map((c, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded bg-warm-parchment/60 text-[11px] font-sans text-ink font-semibold"
                        >
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3">
                      <Link
                        to={service.ctaLink}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-ink text-paper rounded font-serif text-xs font-bold hover:bg-forest transition-colors shadow-sm"
                      >
                        <span>{service.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-brass" />
                      </Link>
                    </div>
                  </div>

                  {/* Image Column */}
                  <div className={`lg:col-span-5 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="aspect-[4/3] rounded overflow-hidden border border-warm-parchment shadow-book bg-paper-light">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
