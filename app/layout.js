import './globals.css'

export const metadata = {
  title: 'Make a Nuke Again | The Satirical Trump Clicker Game',
  description: 'Make a Nuke Again - A hilarious satirical clicker game where you click on Trump to reach 1 billion clicks and trigger a nuclear explosion. Play the ultimate political satire game online now!',
  keywords: 'clicker game, satirical game, trump game, political satire, idle game, web game',
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Make a Nuke Again | The Satirical Trump Clicker Game',
    description: 'A hilarious satirical clicker game where you click on Trump to reach 1 billion clicks and trigger a nuclear explosion.',
    url: 'https://makeanukeagain.com',
    type: 'website',
    images: [
      {
        url: 'https://makeanukeagain.com/usa_president.jpg',
        width: 800,
        height: 800,
        alt: 'Make a Nuke Again - Trump Clicker Game',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Make a Nuke Again | Satirical Trump Clicker Game',
    description: 'Click on Trump to reach 1 billion clicks and trigger a nuclear explosion!',
    images: ['https://makeanukeagain.com/usa_president.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
