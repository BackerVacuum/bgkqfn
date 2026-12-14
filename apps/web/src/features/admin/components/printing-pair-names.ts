// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createContext, use } from "react";

const EMPTY: ReadonlyMap<string, string> = new Map();

export const PrintingPairNamesContext = createContext<ReadonlyMap<string, string>>(EMPTY);

export function usePrintingPairNames(): ReadonlyMap<string, string> {
  return use(PrintingPairNamesContext);
}
