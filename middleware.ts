import { withAuth } from 'next-auth/middleware'

/**
 * Middleware de Proteção de Rotas
 *
 * Protege rotas autenticadas usando NextAuth middleware
 * Executa verificação server-side no Edge antes do rendering
 *
 * Rotas protegidas: /dashboard e sub-rotas
 * Redirect: /login (se não autenticado)
 */

export default withAuth({
  pages: {
    signIn: '/login',
  },
})

export const config = {
  matcher: ['/dashboard/:path*']
}
