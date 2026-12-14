// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import {
  SharedCollectionAction,
  SharedPageContent,
} from "@/features/groups/components/friend-group-shared-page";
import { FriendGroupSectionFrame } from "@/features/groups/components/friend-group-shell";
import { m } from "@/paraglide/messages.js";

export const Route = createLazyFileRoute("/_app/_authenticated/groups/$slug_/shared")({
  component: GroupSharedRoute,
});

function GroupSharedRoute() {
  const { slug } = Route.useParams();
  return (
    <FriendGroupSectionFrame
      slug={slug}
      title={m.groups_nav_collections()}
      actions={<SharedCollectionAction slug={slug} />}
      render={(data) => <SharedPageContent slug={slug} data={data} />}
    />
  );
}
