/**
 * AuthLayout Component
 * Layout wrapper para páginas de autenticação
 */

interface AuthLayoutProps {
  children: React.ReactNode
  leftColumn: React.ReactNode
  variant?: 'default' | 'login'
}

export default function AuthLayout({
  children,
  leftColumn,
  variant = 'default'
}: AuthLayoutProps) {
  const rightColumnClass = variant === 'login'
    ? 'right-column right-column-login'
    : 'right-column'

  return (
    <main className="page-container">
      {leftColumn}
      <section className={rightColumnClass} aria-label="Formulário de autenticação">
        <div className="form-card">
          {children}
        </div>
      </section>
    </main>
  )
}
