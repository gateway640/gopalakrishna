import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="pt-24 sm:pt-28 pb-3.5 px-4 bg-[#FAF8F5] border-b border-[#E5E9E2]">
      <div className="max-w-[1360px] mx-auto flex items-center text-xs text-[#536259] overflow-x-auto whitespace-nowrap">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#0F2D24] transition-colors font-medium">
          <Home className="w-3.5 h-3.5 text-[#2A5C45]" />
          <span>Home</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-stone-400 shrink-0" />
              {isLast || !item.href ? (
                <span className="font-semibold text-[#0F2D24] truncate max-w-[280px]">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-[#0F2D24] transition-colors">
                  {item.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
