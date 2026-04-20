import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '../components/navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Toko Online CP5',
  description: 'Aplikasi Toko Online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
          <Navbar />
          <main className="min-h-screen bg-gray-50 pt-16">
            {children}
          </main>
      </body>
    </html>
  )
}