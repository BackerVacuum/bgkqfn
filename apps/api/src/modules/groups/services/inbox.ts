// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Repos } from "../../../deps.js";

export function ensureInbox(repos: Repos, userId: string): Promise<string> {
  return repos.collections.ensureInbox(userId);
}
