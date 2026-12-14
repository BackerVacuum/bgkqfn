// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/_app/decks")({
  component: DecksLayout,
});

function DecksLayout() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
