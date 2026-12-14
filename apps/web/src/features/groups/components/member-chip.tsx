// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";

import { UserAvatar } from "@/components/user-avatar";
import { memberName } from "@/lib/member-name";
import { cn } from "@/lib/utils";

export function MemberChip({
  image,
  name,
  gravatarHash,
  label,
  className,
  labelClassName,
}: {
  image?: string | null;
  name?: string | null;
  gravatarHash?: string | null;
  label?: ReactNode;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <span className={cn("flex min-w-0 items-center gap-1.5", className)}>
      <UserAvatar image={image} name={name} gravatarHash={gravatarHash} size="sm" />
      <span className={cn("truncate text-sm", labelClassName)}>{label ?? memberName(name)}</span>
    </span>
  );
}
