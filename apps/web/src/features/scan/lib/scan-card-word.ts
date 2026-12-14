// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { m } from "@/paraglide/messages.js";

export function cardWord(count: number): string {
  return m.scan_card_word({ count });
}
