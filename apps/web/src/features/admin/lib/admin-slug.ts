// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { kebabKeyRegex, slugRegex } from "@openrift/shared/contracts/admin/shared";

export function isValidSlug(value: string): boolean {
  return slugRegex.test(value);
}

export function isValidKebabKey(value: string): boolean {
  return kebabKeyRegex.test(value);
}
