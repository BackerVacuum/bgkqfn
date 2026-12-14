// free signals: https://194-242-56-10.sslip.io/m/gh
type SplitNode =
  | "loader"
  | "component"
  | "pendingComponent"
  | "errorComponent"
  | "notFoundComponent";

const ADMIN_ROUTE_ID = "/_app/_authenticated/admin";

/** Error and pending components stay inline: they must render before any chunk loads. */
export function adminRouteSplitBehavior({
  routeId,
}: {
  routeId: string;
}): SplitNode[][] | undefined {
  if (routeId !== ADMIN_ROUTE_ID && !routeId.startsWith(`${ADMIN_ROUTE_ID}/`)) {
    return undefined;
  }
  return [["loader"], ["component"]];
}
