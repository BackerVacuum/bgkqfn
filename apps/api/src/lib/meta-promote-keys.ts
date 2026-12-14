// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function eventPromoteKey(eventId: string): string {
  return `event:${eventId}`;
}

export function sourcePromoteKey(provider: string, externalId: string): string {
  return `source:${provider}:${externalId}`;
}
