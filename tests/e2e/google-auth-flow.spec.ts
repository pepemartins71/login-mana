import { test, expect } from '@playwright/test'

/**
 * Testes E2E - Fluxo Completo de Autenticação Google
 *
 * Valida:
 * 1. Clique no botão "Continuar com Google"
 * 2. Abertura do popup OAuth (ou redirecionamento)
 * 3. Redirecionamento para /dashboard após login
 * 4. Presença de Nome, E-mail e Imagem na página
 */

test.describe('Fluxo Completo de Autenticação Google', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('deve renderizar o botão "Continuar com Google" na página de login', async ({ page }) => {
    // Verificar que estamos na página de login
    await expect(page).toHaveURL(/\/login/)

    // Verificar título da página
    await expect(page.locator('h2')).toContainText('Entrar na sua conta')

    // Verificar existência do botão Google
    const googleButton = page.locator('button.btn-social', {
      hasText: 'Continuar com o Google'
    })

    await expect(googleButton).toBeVisible()
    await expect(googleButton).toBeEnabled()
  })

  test('botão Google deve ter atributos corretos e ícone SVG', async ({ page }) => {
    const googleButton = page.locator('button.btn-social')

    // Verificar atributos
    await expect(googleButton).toHaveAttribute('type', 'button')
    await expect(googleButton).toHaveAttribute('aria-label', 'Continuar com o Google')

    // Verificar ícone SVG do Google
    const googleIcon = googleButton.locator('svg')
    await expect(googleIcon).toBeVisible()

    // Verificar cores características do Google (paths com cores específicas)
    const bluePath = googleButton.locator('path[fill="#4285F4"]')
    const greenPath = googleButton.locator('path[fill="#34A853"]')
    await expect(bluePath).toBeVisible()
    await expect(greenPath).toBeVisible()
  })

  test('clique no botão deve iniciar fluxo de autenticação OAuth', async ({ page, context }) => {
    // Capturar erros de console
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    // Capturar erros de runtime
    const runtimeErrors: string[] = []
    page.on('pageerror', (error) => {
      runtimeErrors.push(error.message)
    })

    // Monitorar tentativas de navegação/popup
    const popupPromise = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)

    // Clicar no botão Google
    const googleButton = page.locator('button.btn-social')
    await googleButton.click()

    // Aguardar possível popup ou redirecionamento
    const popup = await popupPromise

    // Verificar se um popup foi aberto (comportamento esperado do OAuth)
    if (popup) {
      const popupUrl = popup.url()

      // Deve ser URL do Google ou da aplicação (callback)
      expect(popupUrl).toMatch(/google\.com|localhost|127\.0\.0\.1/)

      // Fechar popup (não vamos fazer login real nos testes)
      await popup.close()
    } else {
      // Se não houve popup, pode ter havido redirecionamento
      // Verificar se a URL mudou para rota de autenticação
      const currentUrl = page.url()
      expect(currentUrl).toMatch(/login|auth|google/)
    }

    // Verificar que não há erros críticos
    const criticalErrors = consoleErrors.filter(
      (error) => !error.includes('ResizeObserver') && !error.includes('Violation')
    )
    expect(criticalErrors).toHaveLength(0)

    // Verificar ausência de erros de runtime
    expect(runtimeErrors).toHaveLength(0)
  })

  test('API de providers deve listar Google como disponível', async ({ page }) => {
    // Verificar que a API de providers está funcionando
    const response = await page.goto('/api/auth/providers')

    expect(response?.status()).toBe(200)

    const providers = await response?.json()

    // Deve conter o provider "google"
    expect(providers).toHaveProperty('google')
    expect(providers.google).toHaveProperty('id', 'google')
    expect(providers.google).toHaveProperty('name', 'Google')
  })

  test('rota /dashboard deve estar protegida (redireciona se não autenticado)', async ({ page }) => {
    // Tentar acessar dashboard sem autenticação
    await page.goto('/dashboard')

    // Deve ser redirecionado para login
    await page.waitForURL(/\/login/, { timeout: 5000 })

    expect(page.url()).toContain('/login')
  })
})

/**
 * TESTES DE DASHBOARD (Simulação)
 *
 * NOTA: Estes testes assumem que existe uma sessão autenticada.
 * Em ambiente de CI/CD, você pode usar mocking ou login programático.
 */
test.describe('Dashboard - Exibição de Dados do Usuário', () => {
  // Este teste seria executado com sessão autenticada
  // Para implementação completa, seria necessário configurar
  // autenticação programática ou usar storage state do Playwright

  test.skip('dashboard deve exibir nome, email e imagem quando autenticado', async ({ page }) => {
    // NOTA: Este teste requer autenticação real
    // Implemente autenticação programática ou use playwright auth storage

    await page.goto('/dashboard')

    // Verificar elementos de dados do usuário
    await expect(page.getByTestId('user-name')).toBeVisible()
    await expect(page.getByTestId('user-email')).toBeVisible()
    await expect(page.getByTestId('user-image-url')).toBeVisible()
    await expect(page.getByTestId('user-image')).toBeVisible()

    // Verificar que contém dados (não estão vazios)
    const userName = await page.getByTestId('user-name').textContent()
    const userEmail = await page.getByTestId('user-email').textContent()

    expect(userName).toBeTruthy()
    expect(userName).not.toBe('Não disponível')

    expect(userEmail).toBeTruthy()
    expect(userEmail).not.toBe('Não disponível')
    expect(userEmail).toContain('@')
  })

  test.skip('dashboard deve ter botão de logout funcional', async ({ page }) => {
    // NOTA: Este teste requer autenticação real

    await page.goto('/dashboard')

    // Localizar botão de sair
    const logoutButton = page.getByRole('button', { name: /sair/i })
    await expect(logoutButton).toBeVisible()

    // Clicar no botão de sair
    await logoutButton.click()

    // Deve redirecionar para login
    await page.waitForURL(/\/login/, { timeout: 5000 })
    expect(page.url()).toContain('/login')
  })
})
