// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { MemberDetailPage } from "@/features/groups/components/member-detail-page";

export const Route = createLazyFileRoute("/_app/_authenticated/groups/$slug_/members_/$userId")({
  component: MemberDetailRoute,
});

function MemberDetailRoute() {
  const { slug, userId } = Route.useParams();
  return <MemberDetailPage slug={slug} userId={userId} />;
}
