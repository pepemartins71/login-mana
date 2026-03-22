'use client'

import { useState, FormEvent, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import LeftColumn from '@/components/LeftColumn'
import AuthLayout from '@/components/AuthLayout'
import { validateForgotPasswordForm, ForgotPasswordFormData } from '@/lib/validations'

export default function RecuperarSenhaPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    email: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof ForgotPasswordFormData, string>>>({})
  const [codeSent, setCodeSent] = useState(false)
  const [isButtonDisabled, setIsButtonDisabled] = useState(false)
  const [recoveryCode, setRecoveryCode] = useState('')
  const [timeLeft, setTimeLeft] = useState(0)  // ← Inicia com 0 (contador inativo)

  // Timer countdown - só executa quando timeLeft > 0
  useEffect(() => {
    if (timeLeft <= 0) {
      setIsButtonDisabled(false)  // Reabilita botão quando contador zerar
      return
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [timeLeft])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error when user starts typing
    if (errors[name as keyof ForgotPasswordFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validation = validateForgotPasswordForm(formData)

    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    // Form is valid - iniciar processo de envio de código
    setCodeSent(true)           // Marca que código foi enviado
    setIsButtonDisabled(true)   // Desabilita botão
    setTimeLeft(59)             // Inicia contador em 59 segundos
  }

  const handleBackToLogin = () => {
    router.push('/login')
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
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
        <h2>Recuperar sua senha</h2>
        <p>Insira o e-mail associado a sua conta para receber o código de recuperação.</p>
      </header>

      <form className="forgot-password-form" onSubmit={handleSubmit} noValidate>
        {/* Mensagem de Confirmação (aparece após envio) */}
        {codeSent && (
          <div className="confirmation-message">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="10" fill="#8A1A31" opacity="0.2" />
              <path
                d="M6 10L8.5 12.5L14 7"
                stroke="#8A1A31"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p>Código enviado para <strong>{formData.email}</strong></p>
          </div>
        )}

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

        {/* Campo de Código de Recuperação (aparece após envio) */}
        {codeSent && (
          <div className="input-group">
            <label htmlFor="code">Código de recuperação</label>
            <input
              type="text"
              id="code"
              name="code"
              placeholder="Digite o código recebido"
              autoComplete="one-time-code"
              value={recoveryCode}
              onChange={(e) => setRecoveryCode(e.target.value)}
              maxLength={6}
            />
          </div>
        )}

        {/* Primary CTA Button */}
        <button
          type="submit"
          className="btn-primary"
          disabled={isButtonDisabled}
        >
          {isButtonDisabled
            ? `Aguarde ${formatTime(timeLeft)} para reenviar`
            : 'Enviar código de recuperação'
          }
        </button>

        {/* Divider */}
        <div className="divider-with-text">
          <span>ou</span>
        </div>

        {/* Back to Login Button */}
        <button
          type="button"
          className="btn-secondary-simple"
          onClick={handleBackToLogin}
        >
          Voltar para o login
        </button>

        {/* Footer */}
        <footer className="form-footer">
          Não tem uma conta? <Link href="/cadastro">Criar conta</Link>
        </footer>
      </form>
    </AuthLayout>
  )
}
