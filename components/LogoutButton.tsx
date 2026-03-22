'use client'

import { signOut } from 'next-auth/react'

/**
 * LogoutButton Component
 * Botão client-side para logout usando NextAuth
 * Extraído do Dashboard para permitir que o Dashboard seja um Server Component
 */

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/login' })}
      style={{
        padding: '12px 24px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}
    >
      🚪 Sair e Voltar para Login
    </button>
  )
}
