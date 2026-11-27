import React from 'react';
import { Link } from 'react-router-dom';
import { BookX, ArrowRight, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-paper min-h-[75vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 rounded-full bg-warm-parchment/70 flex items-center justify-center mb-6 text-forest">
        <BookX className="w-10 h-10 opacity-60" />
      </div>

      <span className="editorial-tag text-brass-dark block mb-2">Page Not In Registry &bull; Folio 404</span>
      
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-3">
        The Page You Seek Is Lost to the Stacks
      </h1>

      <p className="text-sm text-ink-muted font-sans max-w-md mx-auto leading-relaxed mb-8">
        The catalog link you accessed may have moved to another archival wing or is no longer in circulation.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="px-6 py-3 bg-ink text-paper rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-forest transition-colors shadow-sm flex items-center gap-2"
        >
          <Home className="w-4 h-4 text-brass" /> Return to Sanctuary
        </Link>
        <Link
          to="/explore"
          className="px-6 py-3 bg-paper border border-warm-parchment text-ink rounded font-serif text-xs font-semibold hover:bg-warm-parchment/60 transition-colors flex items-center gap-1.5"
        >
          <span>Explore 5,000 Cataloged Items</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
