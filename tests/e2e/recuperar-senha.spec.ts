import { test, expect } from '@playwright/test'

/**
 * Testes E2E - Página de Recuperação de Senha
 *
 * Valida o fluxo completo de recuperação de senha:
 * 1. Estado inicial (sem contador ativo)
 * 2. Clique no botão inicia contador
 * 3. Botão desabilitado durante 59s
 * 4. Mensagem de confirmação aparece
 * 5. Campo de código aparece
 * 6. Botão reabilitado após contador zerar
 * 7. Validação de formulário
 */

test.describe('Recuperar Senha - Fluxo Completo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/recuperar-senha')
  })

  test('deve renderizar a página sem erros', async ({ page }) => {
    // Verificar título
    await expect(page.locator('h2')).toContainText('Recuperar sua senha')

    // Verificar que não há erros no console
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    await page.waitForLoadState('networkidle')
    expect(consoleErrors).toHaveLength(0)
  })

  test('estado inicial: contador deve estar em 0:00 e botão habilitado', async ({ page }) => {
    // Verificar que botão está habilitado
    const submitButton = page.locator('button.btn-primary')
    await expect(submitButton).toBeEnabled()
    await expect(submitButton).toContainText('Enviar código de recuperação')

    // Verificar que mensagem de confirmação NÃO está visível
    const confirmationMessage = page.locator('.confirmation-message')
    await expect(confirmationMessage).not.toBeVisible()

    // Verificar que campo de código NÃO está visível
    const codeInput = page.locator('input[name="code"]')
    await expect(codeInput).not.toBeVisible()
  })

  test('deve validar email antes de enviar', async ({ page }) => {
    const submitButton = page.locator('button.btn-primary')

    // Tentar enviar com email vazio
    await submitButton.click()

    // Deve aparecer mensagem de erro
    const errorMessage = page.locator('.error-message')
    await expect(errorMessage).toBeVisible()
    await expect(errorMessage).toContainText('Este campo é obrigatório')
  })

  test('deve validar formato de email', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')

    // Preencher com email inválido
    await emailInput.fill('email-invalido')
    await submitButton.click()

    // Deve aparecer mensagem de erro
    const errorMessage = page.locator('.error-message')
    await expect(errorMessage).toBeVisible()
    await expect(errorMessage).toContainText('e-mail válido')
  })

  test('clique no botão: deve iniciar contador, desabilitar botão e mostrar confirmação', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')

    // Preencher email válido
    await emailInput.fill('teste@exemplo.com')

    // Verificar estado ANTES do clique
    await expect(submitButton).toBeEnabled()
    await expect(submitButton).toContainText('Enviar código de recuperação')

    // Clicar no botão
    await submitButton.click()

    // Verificar estado DEPOIS do clique
    await expect(submitButton).toBeDisabled()
    await expect(submitButton).toContainText('Aguarde')

    // Verificar que mensagem de confirmação APARECEU
    const confirmationMessage = page.locator('.confirmation-message')
    await expect(confirmationMessage).toBeVisible()
    await expect(confirmationMessage).toContainText('Código enviado para')
    await expect(confirmationMessage).toContainText('teste@exemplo.com')

    // Verificar que campo de código APARECEU
    const codeInput = page.locator('input[name="code"]')
    await expect(codeInput).toBeVisible()
    await expect(codeInput).toHaveAttribute('placeholder', 'Digite o código recebido')
  })

  test('campo de código deve aceitar entrada após envio', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')

    // Enviar código
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Campo de código deve estar visível
    const codeInput = page.locator('input[name="code"]')
    await expect(codeInput).toBeVisible()

    // Digitar código
    await codeInput.fill('123456')
    await expect(codeInput).toHaveValue('123456')

    // Verificar maxLength
    await expect(codeInput).toHaveAttribute('maxLength', '6')
  })

  test('botão "Voltar para o login" deve estar sempre visível e funcional', async ({ page }) => {
    const backButton = page.locator('button.btn-secondary-simple')

    // Verificar visibilidade e texto
    await expect(backButton).toBeVisible()
    await expect(backButton).toContainText('Voltar para o login')

    // Clicar no botão
    await backButton.click()

    // Deve redirecionar para /login
    await expect(page).toHaveURL(/\/login/)
  })

  test('botão deve permanecer visível após enviar código', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')
    const backButton = page.locator('button.btn-secondary-simple')

    // Enviar código
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Botão "Voltar para o login" deve continuar visível
    await expect(backButton).toBeVisible()
    await expect(backButton).toBeEnabled()
  })

  test('footer com link "Criar conta" deve estar visível', async ({ page }) => {
    const footer = page.locator('.form-footer')
    await expect(footer).toBeVisible()
    await expect(footer).toContainText('Não tem uma conta?')

    const signupLink = footer.locator('a[href="/cadastro"]')
    await expect(signupLink).toBeVisible()
    await expect(signupLink).toContainText('Criar conta')
  })

  test('contador deve decrementar a cada segundo', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')

    // Enviar código
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Verificar que botão mostra "Aguarde 0:59"
    await expect(submitButton).toContainText('0:59')

    // Aguardar 2 segundos
    await page.waitForTimeout(2000)

    // Verificar que contador decrementou (deve mostrar 0:57 ou 0:56)
    const buttonText = await submitButton.textContent()
    expect(buttonText).toMatch(/0:5[67]/)
  })

  test('botão deve ser reabilitado após contador chegar a zero', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')

    // Enviar código
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Botão deve estar desabilitado
    await expect(submitButton).toBeDisabled()

    // Aguardar 61 segundos (59s do contador + 2s de margem)
    // NOTA: Este teste é lento, pode ser skipado em CI
    await page.waitForTimeout(61000)

    // Botão deve estar habilitado novamente
    await expect(submitButton).toBeEnabled()
    await expect(submitButton).toContainText('Enviar código de recuperação')
  }, { timeout: 70000 })  // Aumenta timeout do teste para 70s

  test('não deve enviar múltiplas vezes se clicar enquanto desabilitado', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')

    // Enviar código
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Botão deve estar desabilitado
    await expect(submitButton).toBeDisabled()

    // Tentar clicar novamente (não deve fazer nada)
    await submitButton.click({ force: true })

    // Botão deve continuar desabilitado
    await expect(submitButton).toBeDisabled()

    // Mensagem de confirmação deve aparecer apenas UMA vez
    const confirmationMessages = page.locator('.confirmation-message')
    await expect(confirmationMessages).toHaveCount(1)
  })
})

test.describe('Recuperar Senha - Acessibilidade', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/recuperar-senha')
  })

  test('campos devem ter labels corretos', async ({ page }) => {
    const emailLabel = page.locator('label[for="email"]')
    await expect(emailLabel).toContainText('Endereço de e-mail')

    // Após enviar código
    const emailInput = page.locator('input[name="email"]')
    const submitButton = page.locator('button.btn-primary')
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Label do campo de código deve aparecer
    const codeLabel = page.locator('label[for="code"]')
    await expect(codeLabel).toBeVisible()
    await expect(codeLabel).toContainText('Código de recuperação')
  })

  test('inputs devem ter atributos de acessibilidade corretos', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]')

    // Verificar atributos
    await expect(emailInput).toHaveAttribute('type', 'email')
    await expect(emailInput).toHaveAttribute('required')
    await expect(emailInput).toHaveAttribute('autocomplete', 'email')

    // Após enviar código
    const submitButton = page.locator('button.btn-primary')
    await emailInput.fill('teste@exemplo.com')
    await submitButton.click()

    // Campo de código deve ter atributos corretos
    const codeInput = page.locator('input[name="code"]')
    await expect(codeInput).toHaveAttribute('autocomplete', 'one-time-code')
    await expect(codeInput).toHaveAttribute('maxLength', '6')
  })

  test('mensagens de erro devem ter role="alert"', async ({ page }) => {
    const submitButton = page.locator('button.btn-primary')

    // Tentar enviar sem preencher
    await submitButton.click()

    // Mensagem de erro deve ter role="alert"
    const errorMessage = page.locator('.error-message')
    await expect(errorMessage).toHaveAttribute('role', 'alert')
  })
})
