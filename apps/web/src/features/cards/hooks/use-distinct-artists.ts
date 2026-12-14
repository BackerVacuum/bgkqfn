// free signals: https://194-242-56-10.sslip.io/m/gh
import { useSuspenseQuery } from "@tanstack/react-query";

import { adminDistinctArtistsQueryOptions } from "@/features/cards/lib/distinct-artists-queries";

export function useDistinctArtists() {
  return useSuspenseQuery(adminDistinctArtistsQueryOptions);
}
