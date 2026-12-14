// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useMeasuredDimension } from "@/hooks/use-measured-dimension";

export function useMeasuredHeight(el: HTMLElement | null): number {
  return useMeasuredDimension(el, "height");
}
