import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const NewsletterFinalCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useNotification();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      showToast(
        'Welcome to The RK Literary Gazette',
        'Your subscription to private releases & archival notes is active.',
        'brass'
      );
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-forest text-paper-warm relative overflow-hidden">
      {/* Background radial textures */}
      <div className="absolute inset-0 bg-forest-texture opacity-40 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brass/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-ink/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Newsletter Subscription Details (Col 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-surface border border-brass/40 text-brass text-xs font-sans tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Section 10 &bull; The RK Literary Gazette &bull; Private Editions</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-paper leading-tight">
              Begin Your Next Intellectual &amp;
              <span className="block text-brass font-serif italic">Creative Chapter With Us.</span>
            </h2>

            <p className="text-sm sm:text-base text-paper/80 leading-relaxed font-sans max-w-xl">
              Subscribe to receive curated bi-weekly bibliographic dispatches, invitations to 
              limited collector edition releases, institutional procurement bulletins, and master 
              stationery reviews.
            </p>

            {/* Form */}
            {submitted ? (
              <div className="p-4 rounded bg-forest-surface border border-brass/40 max-w-lg flex items-center gap-3 text-paper">
                <CheckCircle2 className="w-6 h-6 text-brass flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-bold">Subscription Received</h4>
                  <p className="text-xs text-paper/80">
                    Welcome to our global community of scholars, writers, and fine artists.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="max-w-lg flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-paper/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your academic or personal email..."
                    className="w-full pl-10 pr-4 py-3 bg-forest-surface border border-brass/30 rounded text-paper placeholder:text-paper/40 text-sm focus:outline-none focus:border-brass transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-brass text-ink rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-brass-light transition-colors whitespace-nowrap shadow-sm"
                >
                  Join Gazette
                </button>
              </form>
            )}

            <div className="flex items-center gap-4 text-xs text-paper/60 pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-brass" /> Strictly No Spam
              </span>
              <span>&bull;</span>
              <span>Unsubscribe Anytime with One Click</span>
            </div>
          </div>

          {/* Right: Strong Final Shopping Call to Action (Col 8-12) */}
          <div className="lg:col-span-5 bg-ink p-8 rounded border border-brass/40 shadow-2xl relative">
            <span className="editorial-tag text-brass block mb-2">Immediate Dispatch</span>
            <h3 className="font-serif text-2xl font-bold text-paper mb-3">
              Explore All 5,000 Verified Curations
            </h3>
            <p className="text-xs text-paper/80 font-sans leading-relaxed mb-6">
              Access the complete unified directory across Books, Educational Materials, 
              Office Supplies, School Products, and Art Materials with intelligent filters, 
              instant search, and express shipping.
            </p>

            <div className="space-y-3">
              <Link
                to="/explore"
                className="w-full py-3.5 px-6 bg-brass text-ink rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-brass-light transition-colors flex items-center justify-center gap-2 shadow-sm text-center"
              >
                <span>Enter Complete 5,000 Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="w-full py-3 px-6 bg-forest/40 border border-brass/30 text-paper rounded font-serif text-xs font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2 text-center"
              >
                <span>Institutional &amp; Bulk Procurement Desk</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
