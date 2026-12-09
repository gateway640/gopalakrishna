import React, { createContext, useContext } from 'react';
import { ResolvedSeoMeta } from '../seo/seoConfig';

interface SeoContextValue {
  collectSeo?: (meta: ResolvedSeoMeta) => void;
}

const SeoContext = createContext<SeoContextValue>({});

export const SeoProvider: React.FC<{
  children: React.ReactNode;
  onCollectSeo?: (meta: ResolvedSeoMeta) => void;
}> = ({ children, onCollectSeo }) => {
  return (
    <SeoContext.Provider value={{ collectSeo: onCollectSeo }}>
      {children}
    </SeoContext.Provider>
  );
};

export const useSeoCollector = () => useContext(SeoContext).collectSeo;
