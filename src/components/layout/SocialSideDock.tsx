import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SOCIAL_PROFILES } from '../common/SocialIcons';

/**
 * Sticky left-edge vertical social side boxes rendered across all pages.
 * Expands individual boxes on desktop hover/focus to show platform names and
 * provides a compact mobile collapse toggle so narrow-screen reading stays clear.
 */
export const SocialSideDock: React.FC = () => {
  const [mobileCollapsed, setMobileCollapsed] = useState(false);

  if (SOCIAL_PROFILES.length === 0) return null;

  return (
    <aside
      aria-label="Official Social Media Profiles"
      className="fixed left-0 top-1/2 -translate-y-1/2 z-30 flex flex-col items-start gap-1.5 pointer-events-none"
    >
      <nav
        aria-label="Social Media Links"
        className={`${
          mobileCollapsed ? 'hidden sm:flex' : 'flex'
        } flex-col items-start gap-1.5`}
      >
        {SOCIAL_PROFILES.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            title={`${item.name} — Gopala Krishna Nursery`}
            className={`group pointer-events-auto flex items-center h-9 sm:h-11 w-9 sm:w-11 sm:hover:w-36 sm:focus-visible:w-36 overflow-hidden rounded-r-xl text-white border border-l-0 border-white/30 shadow-[0_4px_14px_rgba(0,0,0,0.24)] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07A] ${item.boxClass}`}
          >
            <span className="w-9 sm:w-11 h-9 sm:h-11 shrink-0 flex items-center justify-center">
              <item.Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </span>
            <span className="hidden sm:inline-block pr-3.5 text-xs font-semibold tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
              {item.name}
            </span>
          </a>
        ))}
      </nav>

      {/* Mobile-only compact collapse/expand tab */}
      <button
        type="button"
        onClick={() => setMobileCollapsed((prev) => !prev)}
        aria-label={mobileCollapsed ? 'Show social media links' : 'Hide social media links'}
        title={mobileCollapsed ? 'Show social links' : 'Hide social links'}
        className={`sm:hidden pointer-events-auto flex items-center justify-center rounded-r-lg bg-[#122B22]/90 text-[#FAF8F4] border border-l-0 border-white/25 shadow-md transition-colors hover:bg-[#1E4033] ${
          mobileCollapsed ? 'w-6 h-10' : 'w-9 h-6'
        }`}
      >
        {mobileCollapsed ? (
          <ChevronRight className="w-3.5 h-3.5" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5" />
        )}
      </button>
    </aside>
  );
};
