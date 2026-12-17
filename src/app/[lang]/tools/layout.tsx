import type { ReactNode } from "react";
import { CalculatorProvider } from "@/components/marketing/CalculatorProvider";

/** Keep related drafts together during local navigation, never in URLs or persistent storage. */
export default function ToolsLayout({ children }: { children: ReactNode }) {
  return <CalculatorProvider>{children}</CalculatorProvider>;
}
