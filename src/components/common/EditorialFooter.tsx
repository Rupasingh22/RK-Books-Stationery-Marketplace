import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { CATEGORIES_LIST } from '../../data/categories';
import { useNotification } from '../../context/NotificationContext';

export const EditorialFooter: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useNotification();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail && newsletterEmail.includes('@')) {
      setSubscribed(true);
      showToast(
        'Subscription Confirmed',
        'Thank you for joining The RK Literary Gazette.',
        'brass'
      );
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-ink text-paper-warm border-t-2 border-brass/40 relative z-30 overflow-hidden">
      {/* Editorial Trust Ribbon */}
      <div className="border-b border-paper/10 bg-forest/40 py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-brass/15 border border-brass/30 flex items-center justify-center text-brass">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-paper">Authentic Provenance</h4>
              <p className="text-xs text-paper/70">100% Authorized global publishers</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-brass/15 border border-brass/30 flex items-center justify-center text-brass">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-paper">Archival Buffer Dispatch</h4>
              <p className="text-xs text-paper/70">Complimentary above ₹999 orders</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-brass/15 border border-brass/30 flex items-center justify-center text-brass">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-paper">Hassle-Free Replacement</h4>
              <p className="text-xs text-paper/70">14-Day guaranteed peace of mind</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-brass/15 border border-brass/30 flex items-center justify-center text-brass">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-paper">Bibliophile Concierge</h4>
              <p className="text-xs text-paper/70">Specialized sourcing &amp; advice</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Identity & Mission (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-brass text-ink flex items-center justify-center font-serif font-bold text-xl shadow-md">
                RK
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-paper block">
                  RK Books &amp; Stationery
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-brass block">
                  International Marketplace
                </span>
              </div>
            </Link>

            <p className="text-sm text-paper/80 leading-relaxed font-sans pr-4">
              A prestigious international sanctuary for world literature, critical pedagogy, 
              precision office stationery, student campus essentials, and fine art materials.
              Connecting curious minds to 100 heritage publishers and makers across five continents.
            </p>

            {/* Newsletter Subscription Box */}
            <div className="pt-2">
              <span className="editorial-tag text-brass block mb-2">Subscribe to The RK Literary Gazette</span>
              {subscribed ? (
                <div className="flex items-center gap-2 p-2.5 rounded bg-forest/50 border border-brass/40 text-xs text-paper">
                  <CheckCircle2 className="w-4 h-4 text-brass" /> You are now subscribed to curations &amp; releases.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 px-3 py-2 text-xs bg-ink-light border border-paper/20 rounded text-paper placeholder:text-paper/40 focus:outline-none focus:border-brass"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brass text-ink rounded font-serif text-xs font-bold hover:bg-brass-light transition-colors flex items-center gap-1"
                  >
                    Join <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Explore Catalog Links (Col 5-6) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="editorial-tag text-brass block pb-1 border-b border-paper/10">
              The Five Master Disciplines
            </span>
            <ul className="space-y-2 text-sm text-paper/80">
              {CATEGORIES_LIST.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/category/${category.id}`}
                    className="hover:text-brass transition-colors flex items-center justify-between group"
                  >
                    <span>{category.name}</span>
                    <span className="text-[11px] text-paper/40 group-hover:text-brass transition-colors">
                      1,000
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer & Institutional Support (Col 7-9) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="editorial-tag text-brass block pb-1 border-b border-paper/10">
              Services &amp; Advisory
            </span>
            <ul className="space-y-2 text-sm text-paper/80">
              <li>
                <Link to="/about" className="hover:text-brass transition-colors">
                  About Our Brand &amp; Heritage
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brass transition-colors">
                  Institutional Bulk Sourcing
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brass transition-colors">
                  Custom School Notebook Imprints
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-brass transition-colors">
                  The Complete 5,000 Catalog Index
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brass transition-colors">
                  Bibliographic Concierge
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brass transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information Placeholders (Col 10-12) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="editorial-tag text-brass block pb-1 border-b border-paper/10">
              Sanctuary &amp; Desk
            </span>
            <div className="space-y-3 text-xs text-paper/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brass flex-shrink-0 mt-0.5" />
                <span>
                  RK Books &amp; Stationery Marketplace<br />
                  International Publishing Galleria, Suite 400<br />
                  Connaught Literary Crescent, New Delhi 110001
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brass flex-shrink-0" />
                <span>+91 (011) 2384-9000 / +91 98110-00000</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brass flex-shrink-0" />
                <span>concierge@rkmarketplace.demo</span>
              </div>
              <div className="pt-2 text-[11px] text-paper/60">
                Desk Hours: Monday – Saturday, 09:00 to 20:00 IST
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Subtle Editorial Badge */}
        <div className="mt-12 pt-6 border-t border-paper/10 flex flex-col sm:flex-row items-center justify-between text-xs text-paper/60 gap-4">
          <p className="font-sans">
            &copy; {new Date().getFullYear()} RK Books &amp; Stationery Marketplace. All rights reserved. 
            Designed as an international editorial benchmark.
          </p>
          <div className="flex items-center gap-4 text-paper/70">
            <Link to="/about" className="hover:text-brass transition-colors">Privacy Charter</Link>
            <span>&bull;</span>
            <Link to="/about" className="hover:text-brass transition-colors">Terms of Curation</Link>
            <span>&bull;</span>
            <Link to="/contact" className="hover:text-brass transition-colors">Institutional Procurement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
