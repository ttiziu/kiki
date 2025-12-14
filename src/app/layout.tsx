import type { Metadata } from 'next'
import { Pacifico, Montserrat, Inter } from 'next/font/google'
import './globals.css'

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'cody',
  description: 'Una playlist especial',
  icons: {
    icon: [
      { url: '/icons/oña.jpg', type: 'image/jpeg', sizes: 'any' },
    ],
    apple: [
      { url: '/icons/oña.jpg', sizes: '180x180', type: 'image/jpeg' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${pacifico.variable} ${montserrat.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}

