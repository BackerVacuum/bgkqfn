// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface ServerSort {
  key: string;
  direction: "asc" | "desc";
  onChange: (sort: { key: string | null; direction: "asc" | "desc" }) => void;
}
