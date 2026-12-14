// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useMeasuredDimension } from "@/hooks/use-measured-dimension";

export function useMeasuredWidth(el: HTMLElement | null): number {
  return useMeasuredDimension(el, "width");
}
