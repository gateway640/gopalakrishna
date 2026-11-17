import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="pt-20 sm:pt-24 pb-3.5 px-4 bg-[#FAF8F4] border-b border-[#E3DFD4]">
      <div className="max-w-[1360px] mx-auto flex items-center text-xs text-[#515E55] overflow-x-auto whitespace-nowrap">
        <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#122B22] transition-colors font-medium">
          <Home className="w-3.5 h-3.5 text-[#4F8A2C]" />
          <span>Home</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-stone-400 shrink-0" />
              {isLast || !item.href ? (
                <span className="font-semibold text-[#122B22] truncate max-w-[280px]">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-[#122B22] transition-colors">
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
