import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 bg-[#F7F5EE] border-b border-[#E1E5DC]">
      <div className="max-w-[1360px] mx-auto flex items-center text-xs text-[#60685F] overflow-x-auto whitespace-nowrap">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#173F32] transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-stone-400 shrink-0" />
              {isLast || !item.href ? (
                <span className="font-semibold text-[#173F32] truncate max-w-[280px]">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-[#173F32] transition-colors">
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
