// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { AdminPrintingImageResponse } from "@openrift/shared/types/api/admin";

export function printingImageDisplayUrl(img: AdminPrintingImageResponse): string | null {
  if (!img.rehostedUrl) {
    return img.originalUrl;
  }
  return `${img.rehostedUrl}-full.webp`;
}
