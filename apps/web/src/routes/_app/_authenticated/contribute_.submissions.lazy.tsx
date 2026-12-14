// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { MySubmissionsPage } from "@/features/contribute/components/my-submissions-page";

export const Route = createLazyFileRoute("/_app/_authenticated/contribute_/submissions")({
  component: MySubmissionsPage,
});
