"use client";

import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from "react";
import type { IngredientUnit } from "@/lib/marketing/food-cost";

export type RecipeRow = {
  id: number;
  name: string;
  quantity: string;
  unitPrice: string;
  unit: IngredientUnit;
  usableYield: string;
};

type Drafts = {
  recipe?: { rows: RecipeRow[]; portions: string; targetPercent: string };
  dish: Record<string, string>;
  delivery: Record<string, string>;
};

const DraftContext = createContext<[Drafts, Dispatch<SetStateAction<Drafts>>] | null>(null);

/** Scope the visitor's numbers to the mounted tools layout for this language. */
export function CalculatorProvider({ children }: { children: ReactNode }) {
  const state = useState<Drafts>({ dish: {}, delivery: {} });
  return <DraftContext.Provider value={state}>{children}</DraftContext.Provider>;
}

/** Access the in-memory inputs shared by the two modes of each calculator. */
export function useCalculatorDrafts() {
  const state = useContext(DraftContext);
  if (!state) throw new Error("Missing calculator layout");
  return state;
}
