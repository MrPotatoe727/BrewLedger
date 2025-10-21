export const metadata = { title: 'BrewLedger', description: 'Find what’s actually on tap.' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0B0E11] text-[#E6EDF3]">
        <div className="max-w-4xl mx-auto p-6">{children}</div>
      </body>
    </html>
  )
}
