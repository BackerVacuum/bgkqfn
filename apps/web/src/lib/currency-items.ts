// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Currency } from "@openrift/shared/types/api/trade-preferences";
import { CURRENCIES } from "@openrift/shared/types/api/trade-preferences";

import { m } from "@/paraglide/messages.js";

export function isCurrency(value: string): value is Currency {
  return (CURRENCIES as readonly string[]).includes(value);
}

export function currencySelectItems(): { value: Currency; label: string }[] {
  return CURRENCIES.map((value) => ({
    value,
    label: value === "EUR" ? m.profile_trading_currency_eur() : m.profile_trading_currency_usd(),
  }));
}
