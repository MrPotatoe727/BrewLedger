import 'reflect-metadata'
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/healthz', (_req, res) => res.json({ ok: true }))

// Demo endpoint: nearby venues (returns seeded sample data from memory for now)
app.get('/v1/venues/nearby', (req, res) => {
  const lat = Number(req.query.lat), lon = Number(req.query.lon)
  // TODO: Use PostGIS; for now return static list sorted by freshness
  const venues = [
    { id: 'v1', name: 'Hops & Barley', freshness: 0.92 },
    { id: 'v2', name: 'The Malt House', freshness: 0.81 },
    { id: 'v3', name: 'Barrel Room', freshness: 0.44 }
  ]
  res.json(venues.sort((a,b)=>b.freshness-a.freshness))
})

app.get('/v1/venues/:id/taps', (req, res) => {
  res.json([
    { beerId: 'b1', name: 'Citra IPA', abv: 6.7, price: 7.0, sizeOz: 16, status: 'ON' },
    { beerId: 'b2', name: 'Dry Stout', abv: 4.6, price: 6.0, sizeOz: 16, status: 'ON' }
  ])
})

app.post('/v1/checkins', (req, res) => {
  const body = req.body
  // TODO: validate & store
  res.status(201).json({ id: 'chk_' + Date.now(), ...body })
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`API running on ${port}`))
