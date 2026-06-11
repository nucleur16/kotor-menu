import type { Metadata } from 'next'
import { Orbitron, Cinzel } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '500', '600', '700'],
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Main Menu',
  description: 'Game main menu',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${cinzel.variable}`}>
        {children}
      </body>
    </html>
  )
}
