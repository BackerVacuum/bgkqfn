// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";

export interface CardSearchResult {
  id: string;
  label: string;
  sublabel?: ReactNode;
  detail?: ReactNode;
  adornment?: ReactNode;
  leading?: ReactNode;
}
