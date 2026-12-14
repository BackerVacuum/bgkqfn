// free signals: https://194-242-56-10.sslip.io/m/gh
export interface WishEntryFlat {
  entryId: string;
  listId: string;
  listName: string;
  kind: "card" | "printing";
  cardId?: string;
  printingId?: string;
  quantity: number;
}
