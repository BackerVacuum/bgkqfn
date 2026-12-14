// free signals: https://194-242-56-10.sslip.io/m/gh
import type { CardStatLabels } from "@openrift/shared/card-stat-line";
import type { LabelMap } from "@openrift/shared/enum-label";
import type { VariantLabelEnumLabels } from "@openrift/shared/printing-label";

export interface EnumLabels extends VariantLabelEnumLabels, CardStatLabels {
  rarities: LabelMap;
  conditions: LabelMap;
  graders: LabelMap;
}
