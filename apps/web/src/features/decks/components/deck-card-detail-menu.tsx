// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { m } from "@/paraglide/messages.js";

interface DeckCardDetailMenuProps {
  onViewDetail: () => void;
  children?: ReactNode;
}

export function DeckCardDetailMenu({ onViewDetail, children }: DeckCardDetailMenuProps) {
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<div />}>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuItem
          onClick={(event) => {
            event.stopPropagation();
            onViewDetail();
          }}
        >
          {m.decks_card_menu_view_details()}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
