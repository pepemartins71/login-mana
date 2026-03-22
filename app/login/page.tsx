'use client'

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import LeftColumn from '@/components/LeftColumn'
import AuthLayout from '@/components/AuthLayout'
import GoogleButton from '@/components/GoogleButton'
import { validateLoginForm, LoginFormData } from '@/lib/validations'

export default function LoginPage() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name as keyof LoginFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validation = validateLoginForm(formData)

    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    // Form is valid - show success message
    setShowSuccess(true)
  }

  if (showSuccess) {
    return (
      <AuthLayout
        variant="login"
        leftColumn={
          <LeftColumn
            headline={<>Bem-vindo<br />de volta.</>}
            description="Continue sua jornada devocional e reencontre sua comunidade na Palavra."
          />
        }
      >
        <div className="success-message">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="24" fill="#8A1A31" opacity="0.1" />
            <path
              d="M20 24L22 26L28 20"
              stroke="#8A1A31"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h3>Login realizado com sucesso!</h3>
          <p>Redirecionando você para a página principal...</p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      variant="login"
      leftColumn={
        <LeftColumn
          headline={<>Bem-vindo<br />de volta.</>}
          description="Continue sua jornada devocional e reencontre sua comunidade na Palavra."
        />
      }
    >
      <header className="card-header">
        <h2>Entrar na sua conta</h2>
        <p>Que bom ter você de volta por aqui.</p>
      </header>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        {/* Email Input */}
        <div className="input-group">
          <label htmlFor="email">Endereço de e-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="maria@exemplo.com"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleInputChange}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && (
            <span className="error-message" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Password Input with Forgot Password Link */}
        <div className="input-group">
          <div className="label-with-link">
            <label htmlFor="password">Senha</label>
            <Link href="/recuperar-senha" className="forgot-password-link">
              Esqueceu sua senha?
            </Link>
          </div>
          <div className="input-with-icon">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              placeholder="Digite sua senha"
              required
              autoComplete="current-password"
              value={formData.password}
              onChange={handleInputChange}
              className={errors.password ? 'error' : ''}
            />
            <span
              className="input-icon"
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: 'pointer', pointerEvents: 'auto' }}
              role="button"
              tabIndex={0}
              aria-label="Alternar visibilidade da senha"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setShowPassword(!showPassword)
                }
              }}
            >
              {showPassword ? '🔓' : '🔒'}
            </span>
          </div>
          {errors.password && (
            <span className="error-message" role="alert">
              {errors.password}
            </span>
          )}
        </div>

        {/* Primary CTA Button */}
        <button type="submit" className="btn-primary">
          Entrar
        </button>

        {/* Divider */}
        <div className="divider-with-text">
          <span>ou continue com</span>
        </div>

        {/* Google Sign-in Button */}
        <GoogleButton />

        {/* Footer */}
        <footer className="form-footer">
          Não tem uma conta? <Link href="/cadastro">Criar conta</Link>
        </footer>
      </form>
    </AuthLayout>
  )
}
