'use client'

import { signIn, useSession } from 'next-auth/react'
import { useEffect } from 'react'

/**
 * GoogleButton Component
 * Botão "Continuar com Google" integrado ao NextAuth
 * Captura e exibe dados do usuário após autenticação
 */

export default function GoogleButton() {
  const { data: session, status } = useSession()

  // Monitorar quando a autenticação for concluída
  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      // Capturar dados do usuário autenticado
      const userData = {
        id: (session.user as any).id || 'N/A',
        nome: session.user.name || 'N/A',
        email: session.user.email || 'N/A',
        url_imagem: session.user.image || 'N/A',
        email_verified: (session.user as any).email_verified || false,
      }

      // Exibir dados no console conforme requisito
      console.log('✅ Login com Google - Dados do Usuário:', userData)
    }
  }, [status, session])

  const handleGoogleSignIn = () => {
    // Dispara popup do Google OAuth e redireciona para dashboard após sucesso
    signIn('google', {
      callbackUrl: '/dashboard',
      redirect: true
    })
  }

  return (
    <button
      type="button"
      className="btn-social"
      onClick={handleGoogleSignIn}
      aria-label="Continuar com o Google"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M19.6 10.227c0-.709-.064-1.39-.182-2.045H10v3.868h5.382a4.6 4.6 0 01-1.996 3.018v2.51h3.232c1.891-1.742 2.982-4.305 2.982-7.35z"
          fill="#4285F4"
        />
        <path
          d="M10 20c2.7 0 4.964-.895 6.618-2.423l-3.232-2.509c-.895.6-2.04.955-3.386.955-2.605 0-4.81-1.76-5.595-4.123H1.064v2.59A9.996 9.996 0 0010 20z"
          fill="#34A853"
        />
        <path
          d="M4.405 11.9c-.2-.6-.314-1.24-.314-1.9 0-.66.114-1.3.314-1.9V5.51H1.064A9.996 9.996 0 000 10c0 1.614.386 3.14 1.064 4.49l3.34-2.59z"
          fill="#FBBC05"
        />
        <path
          d="M10 3.977c1.468 0 2.786.505 3.823 1.496l2.868-2.868C14.959.99 12.695 0 10 0 6.09 0 2.71 2.24 1.064 5.51l3.34 2.59C5.19 5.736 7.395 3.977 10 3.977z"
          fill="#EA4335"
        />
      </svg>
      <span>Continuar com o Google</span>
    </button>
  )
}
