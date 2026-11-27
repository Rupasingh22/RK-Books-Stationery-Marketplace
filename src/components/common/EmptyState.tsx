import React from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  icon,
}) => {
  return (
    <div className="py-16 px-4 text-center max-w-md mx-auto flex flex-col items-center">
      <div className="w-16 h-16 rounded-full bg-warm-parchment/70 border border-warm-parchment flex items-center justify-center text-ink-muted mb-4">
        {icon || <BookOpen className="w-8 h-8 opacity-60 text-forest" />}
      </div>
      <h3 className="font-serif text-xl font-bold text-ink mb-2">{title}</h3>
      <p className="text-sm text-ink-muted leading-relaxed mb-6 font-sans">{description}</p>
      {actionText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-paper rounded text-xs font-semibold hover:bg-forest transition-colors shadow-sm"
        >
          <RefreshCw className="w-3.5 h-3.5 text-brass" /> {actionText}
        </button>
      )}
    </div>
  );
};
