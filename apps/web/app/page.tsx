'use client'

import { useEffect, useState } from 'react'

type Venue = { id: string; name: string; freshness: number }
export default function Home() {
  const [venues, setVenues] = useState<Venue[]>([])
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/v1/venues/nearby?lat=38.25&lon=-85.76`)
      .then(r => r.json()).then(setVenues).catch(() => setVenues([]))
  }, [])
  return (
    <main>
      <h1 className="text-3xl font-semibold">Nearby (demo)</h1>
      <p className="text-sm opacity-80 mb-6">Freshness-sorted venues from the API.</p>
      <ul className="space-y-2">
        {venues.map(v => (
          <li key={v.id} className="p-3 rounded-lg bg-[#12161B] flex justify-between">
            <span>{v.name}</span>
            <span className="text-sm">Freshness: {v.freshness.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
