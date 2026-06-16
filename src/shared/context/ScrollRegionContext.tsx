"use client";

import { createContext, useContext, type RefObject } from "react";

const ScrollRegionContext =
  createContext<RefObject<HTMLElement | null> | null>(null);

export function ScrollRegionProvider({
  scrollRef,
  children,
}: {
  scrollRef: RefObject<HTMLElement | null>;
  children: React.ReactNode;
}) {
  return (
    <ScrollRegionContext.Provider value={scrollRef}>
      {children}
    </ScrollRegionContext.Provider>
  );
}

export function useScrollRegion() {
  return useContext(ScrollRegionContext);
}
