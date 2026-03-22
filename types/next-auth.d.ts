import 'next-auth'
import 'next-auth/jwt'

declare module 'next-auth' {
  /**
   * Estende a interface Session do NextAuth
   * Adiciona campos customizados ao objeto user
   */
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      email_verified?: boolean
    }
  }

  /**
   * Estende a interface User do NextAuth
   * Adiciona campos recebidos do provider OAuth
   */
  interface User {
    id: string
    email_verified?: boolean
  }
}

declare module 'next-auth/jwt' {
  /**
   * Estende a interface JWT do NextAuth
   * Adiciona campos customizados ao token JWT
   */
  interface JWT {
    id: string
    email_verified?: boolean
  }
}
