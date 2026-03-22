import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
  callbacks: {
    async signIn({ user, account, profile }) {
      // Log de tentativa de login bem-sucedida
      if (account?.provider === 'google') {
        console.log('🔐 Google Sign-In Attempt:', {
          provider: account.provider,
          email: user.email,
        })
      }
      return true
    },

    async jwt({ token, user, account, profile }) {
      // Incluir dados adicionais no token JWT
      if (account && user) {
        token.id = user.id
        token.email_verified = (profile as any)?.email_verified || false
      }
      return token
    },

    async session({ session, token }) {
      // Expor dados adicionais na sessão do cliente
      if (session.user) {
        session.user.id = token.id as string
        session.user.email_verified = token.email_verified as boolean
      }
      return session
    },

    async redirect({ url, baseUrl }) {
      // Após login bem-sucedido, redirecionar para dashboard
      // Permite URLs relativas que começam com "/"
      if (url.startsWith('/')) return `${baseUrl}${url}`
      // Permite URLs da mesma origem
      else if (new URL(url).origin === baseUrl) return url
      // Caso contrário, redireciona para dashboard
      return `${baseUrl}/dashboard`
    },
  },
}
