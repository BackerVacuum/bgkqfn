// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CopyField } from "@/components/ui/copy-field";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function MintedKeyDialog({
  token,
  onClose,
  title,
  description,
  label,
}: {
  token: string | null;
  onClose: () => void;
  title: string;
  description: string;
  label: string;
}) {
  return (
    <Dialog
      open={token !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <CopyField value={token ?? ""} aria-label={label} mono />
      </DialogContent>
    </Dialog>
  );
}
