import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Humaan — Digital Products. Human Experiences.',
  description: 'We design and build digital products for humans.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}