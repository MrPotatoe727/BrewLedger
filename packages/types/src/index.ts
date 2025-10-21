export type Venue = { id: string; name: string; freshness: number }
export type Tap = { beerId: string; name: string; abv?: number; price?: number; sizeOz?: number; status: 'ON'|'KICKED'|'GUEST' }
