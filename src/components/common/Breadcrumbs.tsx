import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  link?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center text-xs text-ink-muted font-sans py-3" aria-label="Breadcrumb">
      <Link to="/" className="hover:text-forest flex items-center gap-1 transition-colors">
        <Home className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3 h-3 mx-2 text-ink-muted/50 flex-shrink-0" />
          {item.link ? (
            <Link to={item.link} className="hover:text-forest transition-colors truncate max-w-[200px]">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink font-semibold truncate max-w-[240px]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
