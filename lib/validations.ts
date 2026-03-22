/**
 * Form Validation Utilities
 * Converted from script.js to TypeScript
 */

export interface ValidationResult {
  isValid: boolean
  errorMessage?: string
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): boolean {
  return password.length >= 8
}

/**
 * Validate individual form field
 */
export function validateField(
  value: string,
  type: 'text' | 'email' | 'password'
): ValidationResult {
  // Check if field is empty
  if (!value.trim()) {
    return {
      isValid: false,
      errorMessage: 'Este campo é obrigatório',
    }
  }

  // Validate email format
  if (type === 'email' && !isValidEmail(value)) {
    return {
      isValid: false,
      errorMessage: 'Por favor, insira um e-mail válido',
    }
  }

  // Validate password strength
  if (type === 'password' && !isValidPassword(value)) {
    return {
      isValid: false,
      errorMessage: 'A senha deve ter pelo menos 8 caracteres',
    }
  }

  return { isValid: true }
}

/**
 * Form data types
 */
export interface SignupFormData {
  fullname: string
  email: string
  password: string
}

export interface LoginFormData {
  email: string
  password: string
}

export interface ForgotPasswordFormData {
  email: string
}

/**
 * Validate signup form
 */
export function validateSignupForm(data: SignupFormData): {
  isValid: boolean
  errors: Partial<Record<keyof SignupFormData, string>>
} {
  const errors: Partial<Record<keyof SignupFormData, string>> = {}

  // Validate fullname
  const fullnameResult = validateField(data.fullname, 'text')
  if (!fullnameResult.isValid) {
    errors.fullname = fullnameResult.errorMessage
  }

  // Validate email
  const emailResult = validateField(data.email, 'email')
  if (!emailResult.isValid) {
    errors.email = emailResult.errorMessage
  }

  // Validate password
  const passwordResult = validateField(data.password, 'password')
  if (!passwordResult.isValid) {
    errors.password = passwordResult.errorMessage
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Validate login form
 */
export function validateLoginForm(data: LoginFormData): {
  isValid: boolean
  errors: Partial<Record<keyof LoginFormData, string>>
} {
  const errors: Partial<Record<keyof LoginFormData, string>> = {}

  // Validate email
  const emailResult = validateField(data.email, 'email')
  if (!emailResult.isValid) {
    errors.email = emailResult.errorMessage
  }

  // Validate password
  const passwordResult = validateField(data.password, 'password')
  if (!passwordResult.isValid) {
    errors.password = passwordResult.errorMessage
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Validate forgot password form
 */
export function validateForgotPasswordForm(data: ForgotPasswordFormData): {
  isValid: boolean
  errors: Partial<Record<keyof ForgotPasswordFormData, string>>
} {
  const errors: Partial<Record<keyof ForgotPasswordFormData, string>> = {}

  // Validate email
  const emailResult = validateField(data.email, 'email')
  if (!emailResult.isValid) {
    errors.email = emailResult.errorMessage
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
