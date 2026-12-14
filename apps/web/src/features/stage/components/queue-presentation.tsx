// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useCards } from "@/features/cards/hooks/use-cards";
import { CardStageMain } from "@/features/stage/components/card-stage-main";
import { PresentationStage } from "@/features/stage/components/presentation-stage";
import type { PresentationItem } from "@/features/stage/lib/presentation-queue";
import { resolveQueuePrintings } from "@/features/stage/lib/presentation-queue";
import { m } from "@/paraglide/messages.js";

export function QueuePresentation({
  printingIds,
  index,
  onIndexChange,
  onExit,
}: {
  printingIds: readonly string[];
  index: number;
  onIndexChange: (index: number) => void;
  onExit: () => void;
}) {
  const { printingsBySideKey } = useCards();

  // A printing may repeat in the queue; the id includes position so React keys don't collide.
  const items: PresentationItem[] = resolveQueuePrintings(printingIds, printingsBySideKey).map(
    (printing, position) => ({ id: `${position}:${printing.printingId}`, printing }),
  );

  return (
    <PresentationStage
      items={items}
      index={index}
      onIndexChange={onIndexChange}
      onExit={onExit}
      exitLabel={m.stage_exit_back_to_queue()}
    >
      <CardStageMain items={items} index={index} />
    </PresentationStage>
  );
}
