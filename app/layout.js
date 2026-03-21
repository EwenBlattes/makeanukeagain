import './globals.css'

export const metadata = {
  title: 'MANA - Make A Nuke Again',
  description: 'A satirical clicker game',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
