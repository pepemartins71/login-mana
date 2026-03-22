import type { Metadata } from 'next'
import { Lora } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import Providers from '@/components/Providers'
import './globals.css'

const lora = Lora({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Maná - Autenticação',
  description: 'O alimento diário, compartilhado em comunidade.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${GeistSans.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
