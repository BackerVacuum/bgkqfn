// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type JsonBody = any;

export async function readJson<T = JsonBody>(res: Response): Promise<T> {
  return (await res.json()) as T;
}
