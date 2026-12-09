import React, { createContext, useContext, useState, useEffect } from 'react';

interface RouterContextType {
  currentPath: string;
  currentSearch: string;
  navigate: (path: string, options?: { replace?: boolean; scrollToTop?: boolean }) => void;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '/',
  currentSearch: '',
  navigate: () => {},
});

export const normalizePath = (p: string): string => {
  if (!p) return '/';
  const clean = p.split('#')[0].split('?')[0];
  if (clean === '') return '/';
  if (!clean.startsWith('/')) return '/' + clean;
  if (clean.length > 1 && !clean.endsWith('/')) {
    return clean + '/';
  }
  return clean;
};

const extractSearch = (p: string): string => {
  const withoutHash = p.split('#')[0];
  const qIndex = withoutHash.indexOf('?');
  return qIndex >= 0 ? withoutHash.slice(qIndex) : '';
};

const scrollToElementId = (id: string) => {
  if (!id || typeof document === 'undefined') return;
  let attempts = 0;
  const tryScroll = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (attempts < 8) {
      attempts += 1;
      setTimeout(tryScroll, 60);
    }
  };
  setTimeout(tryScroll, 40);
};

export const RouterProvider: React.FC<{
  children: React.ReactNode;
  initialPath?: string;
  initialSearch?: string;
}> = ({ children, initialPath = '/', initialSearch = '' }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return normalizePath(initialPath);
  });

  const [currentSearch, setCurrentSearch] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.search || '';
    }
    return initialSearch;
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setCurrentSearch(window.location.search || '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string, options?: { replace?: boolean; scrollToTop?: boolean }) => {
    const [, hashPart] = path.split('#');
    const searchPart = extractSearch(path);
    const normalized = normalizePath(path);
    const fullTarget = `${normalized}${searchPart}${hashPart ? `#${hashPart}` : ''}`;

    if (typeof window !== 'undefined') {
      if (options?.replace) {
        window.history.replaceState({}, '', fullTarget);
      } else {
        window.history.pushState({}, '', fullTarget);
      }
      setCurrentPath(normalized);
      setCurrentSearch(searchPart);

      if (hashPart) {
        scrollToElementId(hashPart);
      } else if (options?.scrollToTop !== false) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <RouterContext.Provider value={{ currentPath, currentSearch, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

export const Link: React.FC<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; className?: string }
> = ({ href, children, className = '', onClick, ...props }) => {
  const { navigate } = useRouter();

  const isExternal =
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('tel:') ||
    href.startsWith('mailto:') ||
    href.startsWith('//');
  const isHash = href.startsWith('#');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (isExternal) return;

    if (isHash) {
      e.preventDefault();
      scrollToElementId(href.slice(1));
      return;
    }

    if (!e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
