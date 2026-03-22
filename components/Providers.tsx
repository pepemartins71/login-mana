'use client'

import { SessionProvider } from 'next-auth/react'

/**
 * Providers Component
 * Wrapper para providers do lado do cliente (NextAuth SessionProvider)
 */

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>
}
