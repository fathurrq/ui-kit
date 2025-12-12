import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Retro 3D UI Kit',
  description: 'A playful, cartoon-styled component library with 3D effects',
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
