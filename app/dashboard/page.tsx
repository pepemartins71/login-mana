import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import LogoutButton from '@/components/LogoutButton'

/**
 * Dashboard Page (Server Component)
 * Página protegida para exibir dados do usuário autenticado
 *
 * Mudanças importantes:
 * - Migrado de Client Component para Server Component
 * - Usa getServerSession() para verificação server-side
 * - Elimina estado de "Carregando..." (verificação instantânea)
 * - Redirect server-side via redirect() do Next.js
 */

export default async function DashboardPage() {
  // Verificação server-side da sessão
  const session = await getServerSession(authOptions)

  // Se não houver sessão válida, redirecionar para login (server-side)
  if (!session?.user) {
    redirect('/login')
  }

  // Extrair dados do usuário com type safety
  const { name, email, image, id, email_verified } = session.user

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace', maxWidth: '800px' }}>
      <h1>✅ Login com Google Realizado com Sucesso!</h1>
      <p style={{ color: '#666', marginTop: '10px' }}>
        Dados retornados pela autenticação Google:
      </p>

      <hr style={{ margin: '20px 0', border: '1px solid #ccc' }} />

      <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>📋 Informações do Usuário</h2>

      <div style={{ marginBottom: '15px' }}>
        <strong>Nome Completo:</strong>
        <p data-testid="user-name" style={{ margin: '5px 0 0 0', fontSize: '16px' }}>
          {name || 'Não disponível'}
        </p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>E-mail:</strong>
        <p data-testid="user-email" style={{ margin: '5px 0 0 0', fontSize: '16px' }}>
          {email || 'Não disponível'}
        </p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>ID do Usuário:</strong>
        <p data-testid="user-id" style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
          {id || 'Não disponível'}
        </p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>E-mail Verificado:</strong>
        <p data-testid="user-email-verified" style={{ margin: '5px 0 0 0', fontSize: '16px' }}>
          {email_verified !== undefined ? (email_verified ? '✅ Sim' : '❌ Não') : 'Não disponível'}
        </p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>URL da Imagem de Perfil:</strong>
        <p data-testid="user-image-url" style={{
          margin: '5px 0 0 0',
          fontSize: '12px',
          wordBreak: 'break-all',
          color: '#0066cc',
          fontFamily: 'monospace'
        }}>
          {image || 'Não disponível'}
        </p>
      </div>

      {image && (
        <div style={{ marginBottom: '15px' }}>
          <strong>Imagem de Perfil:</strong>
          <div style={{ marginTop: '10px' }}>
            <img
              src={image}
              alt="Foto de perfil"
              data-testid="user-image"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                border: '2px solid #ccc'
              }}
            />
          </div>
        </div>
      )}

      <hr style={{ margin: '20px 0', border: '1px solid #ccc' }} />

      <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>🔍 Objeto Completo da Sessão (Debug)</h2>

      <details style={{ marginBottom: '20px' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 'bold', marginBottom: '10px' }}>
          Clique para ver o objeto JSON completo
        </summary>
        <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '15px',
          borderRadius: '5px',
          overflow: 'auto',
          fontSize: '12px',
          border: '1px solid #ddd'
        }}>
          {JSON.stringify(session, null, 2)}
        </pre>
      </details>

      <hr style={{ margin: '20px 0', border: '1px solid #ccc' }} />

      <LogoutButton />
    </div>
  )
}
