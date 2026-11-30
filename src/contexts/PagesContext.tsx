"use client";

import { createContext, useContext } from "react";
import type {
  AllDatisQuery,
  AllEnteBeneficiariosQuery,
  AllEntePromotoresQuery,
  AllFaqsQuery,
  AllGuidelinesQuery,
  AllMisurasQuery,
  AllNewsQuery,
  AllPagesQuery,
  AllResourcesQuery,
  AllSupportosQuery,
  AllUpdatesQuery,
} from "@/graphql/generated";

interface PagesContextType {
  pages: AllPagesQuery;
  faqs: AllFaqsQuery;
  supportos: AllSupportosQuery;
  news: AllNewsQuery;
  resources: AllResourcesQuery;
  guidelines: AllGuidelinesQuery;
  enteBeneficiarios: AllEnteBeneficiariosQuery;
  entePromotores: AllEntePromotoresQuery;
  misuras: AllMisurasQuery;
  updates: AllUpdatesQuery;
  datis: AllDatisQuery;
}

export const PagesContext = createContext<PagesContextType | null>(null);

export function usePages() {
  const context = useContext(PagesContext);
  if (!context) {
    throw new Error(
      "usePages deve essere usato all'interno di un PagesProvider",
    );
  }
  return context;
}

interface PagesProviderProps {
  children: React.ReactNode;
  pages: AllPagesQuery;
  faqs: AllFaqsQuery;
  supportos: AllSupportosQuery;
  news: AllNewsQuery;
  resources: AllResourcesQuery;
  guidelines: AllGuidelinesQuery;
  enteBeneficiarios: AllEnteBeneficiariosQuery;
  entePromotores: AllEntePromotoresQuery;
  misuras: AllMisurasQuery;
  updates: AllUpdatesQuery;
  datis: AllDatisQuery;
}

export function PagesProvider({
  children,
  pages,
  faqs,
  supportos,
  news,
  resources,
  guidelines,
  enteBeneficiarios,
  entePromotores,
  misuras,
  updates,
  datis,
}: PagesProviderProps) {
  return (
    <PagesContext.Provider
      value={{
        pages,
        faqs,
        supportos,
        news,
        resources,
        guidelines,
        enteBeneficiarios,
        entePromotores,
        misuras,
        updates,
        datis,
      }}
    >
      {children}
    </PagesContext.Provider>
  );
}
