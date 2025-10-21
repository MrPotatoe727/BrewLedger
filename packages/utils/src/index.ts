export const api = (path: string, init?: RequestInit) => fetch(`${process.env.API_URL || 'http://localhost:4000'}${path}`, init)
