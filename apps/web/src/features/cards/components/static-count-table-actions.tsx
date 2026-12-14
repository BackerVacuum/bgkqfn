// free signals: https://194-242-56-10.sslip.io/m/gh
interface StaticCountTableActionsProps {
  count: number;
}

export function StaticCountTableActions({ count }: StaticCountTableActionsProps) {
  return count > 0 ? `×${count}` : "";
}
