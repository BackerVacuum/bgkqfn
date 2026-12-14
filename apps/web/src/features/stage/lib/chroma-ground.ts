// free signals: https://194-242-56-10.sslip.io/m/gh
import type { StageGround } from "@openrift/shared/contracts/stage-presets";

export function isChromaGround(ground: StageGround): boolean {
  return ground !== "black";
}
