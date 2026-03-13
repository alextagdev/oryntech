import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Oryntech — AI Systems Built to Scale Revenue',
  description: 'Print Money Like A F*cking Machine. One payment. 30+ AI tools. A business that runs without you.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
