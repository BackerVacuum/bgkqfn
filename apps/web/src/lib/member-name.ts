// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { m } from "@/paraglide/messages.js";

export function memberName(name: string | null | undefined, closed?: boolean): string {
  if (closed) {
    return m.common_former_member();
  }
  return name?.trim() || m.common_unnamed_member();
}
