'use client'

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import LeftColumn from '@/components/LeftColumn'
import AuthLayout from '@/components/AuthLayout'
import GoogleButton from '@/components/GoogleButton'
import { validateSignupForm, SignupFormData } from '@/lib/validations'

export default function CadastroPage() {
  const [formData, setFormData] = useState<SignupFormData>({
    fullname: '',
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof SignupFormData, string>>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name as keyof SignupFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validation = validateSignupForm(formData)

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
        leftColumn={
          <LeftColumn
            headline="O alimento diário, compartilhado em comunidade."
            description="O aplicativo de devocional bíblico que transforma a leitura das Escrituras em uma experiência de comunhão com seus amigos."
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
          <h3>Conta criada com sucesso!</h3>
          <p>Você receberá um e-mail de confirmação em breve.</p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      leftColumn={
        <LeftColumn
          headline="O alimento diário, compartilhado em comunidade."
          description="O aplicativo de devocional bíblico que transforma a leitura das Escrituras em uma experiência de comunhão com seus amigos."
        />
      }
    >
      <header className="card-header">
        <h2>Criar sua conta</h2>
        <p>Comece sua jornada devocional em poucos minutos.</p>
      </header>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        {/* Full Name Input */}
        <div className="input-group">
          <label htmlFor="fullname">Nome completo</label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            placeholder="Maria Silva"
            required
            autoComplete="name"
            value={formData.fullname}
            onChange={handleInputChange}
            className={errors.fullname ? 'error' : ''}
          />
          {errors.fullname && (
            <span className="error-message" role="alert">
              {errors.fullname}
            </span>
          )}
        </div>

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

        {/* Password Input */}
        <div className="input-group">
          <label htmlFor="password">Senha</label>
          <div className="input-with-icon">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              placeholder="Crie uma senha segura"
              required
              autoComplete="new-password"
              minLength={8}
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
          Criar conta gratuita
        </button>

        {/* Divider */}
        <div className="divider-with-text">
          <span>ou continue com</span>
        </div>

        {/* Google Sign-in Button */}
        <GoogleButton />

        {/* Footer */}
        <footer className="form-footer">
          Já tem uma conta? <Link href="/login">Entrar</Link>
        </footer>
      </form>
    </AuthLayout>
  )
}
