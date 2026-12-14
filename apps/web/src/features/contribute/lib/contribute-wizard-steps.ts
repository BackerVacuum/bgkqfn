// free signals: https://194-242-56-10.sslip.io/m/gh
export const WIZARD_STEPS = [
  "compare",
  "different",
  "describe",
  "other-side",
  "photos",
  "send",
] as const;

export type WizardStep = (typeof WIZARD_STEPS)[number];
