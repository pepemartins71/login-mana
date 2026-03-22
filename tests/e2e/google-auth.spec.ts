import { test, expect } from '@playwright/test'

/**
 * Testes E2E para Autenticação com Google
 *
 * NOTA: Estes testes verificam a UI e o fluxo de autenticação,
 * mas NÃO simulam login real no Google (isso requer credenciais reais).
 *
 * Os testes validam:
 * 1. Renderização do botão "Continuar com Google"
 * 2. Ausência de erros no console
 * 3. Comportamento do clique (inicia fluxo OAuth)
 */

test.describe('Autenticação com Google', () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a página de login
    await page.goto('/login')
  })

  test('deve renderizar a página de login sem erros', async ({ page }) => {
    // Verificar título da página
    await expect(page.locator('h2')).toContainText('Entrar na sua conta')

    // Verificar que não há erros no console
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    // Aguardar renderização completa
    await page.waitForLoadState('networkidle')

    // Validar ausência de erros
    expect(consoleErrors).toHaveLength(0)
  })

  test('deve renderizar o botão "Continuar com Google"', async ({ page }) => {
    // Verificar existência do botão
    const googleButton = page.locator('button.btn-social', {
      hasText: 'Continuar com o Google'
    })

    await expect(googleButton).toBeVisible()

    // Verificar que o botão tem o ícone SVG do Google
    const googleIcon = googleButton.locator('svg')
    await expect(googleIcon).toBeVisible()
  })

  test('deve ter atributos de acessibilidade corretos no botão Google', async ({ page }) => {
    const googleButton = page.locator('button.btn-social')

    // Verificar atributos ARIA
    await expect(googleButton).toHaveAttribute('type', 'button')
    await expect(googleButton).toHaveAttribute('aria-label', 'Continuar com o Google')
  })

  test('botão Google deve iniciar fluxo de autenticação ao clicar', async ({ page, context }) => {
    // Capturar erros de console
    const consoleErrors: string[] = []
    const consoleMessages: string[] = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      } else {
        consoleMessages.push(msg.text())
      }
    })

    // Monitorar tentativas de navegação/popup
    const popupPromise = context.waitForEvent('page', { timeout: 5000 }).catch(() => null)

    // Clicar no botão Google
    const googleButton = page.locator('button.btn-social')
    await googleButton.click()

    // Aguardar possível popup ou redirecionamento
    const popup = await popupPromise

    // Se um popup foi aberto (comportamento esperado do OAuth)
    if (popup) {
      // Verificar que a URL do popup contém domínio do Google
      const popupUrl = popup.url()
      expect(popupUrl).toMatch(/google\.com|localhost/)

      // Fechar popup (não vamos fazer login de verdade)
      await popup.close()
    }

    // Verificar que não há erros críticos no console
    const criticalErrors = consoleErrors.filter(
      (error) => !error.includes('ResizeObserver') // Ignorar erros conhecidos do React
    )

    expect(criticalErrors).toHaveLength(0)
  })

  test('deve permanecer na página de login após erro de autenticação', async ({ page }) => {
    // Simular erro de autenticação navegando para URL de erro
    await page.goto('/login?error=Configuration')

    // Verificar que ainda está na página de login
    await expect(page).toHaveURL(/\/login/)

    // Verificar que os elementos da página de login estão presentes
    await expect(page.locator('h2')).toContainText('Entrar na sua conta')
  })

  test('não deve ter erros de runtime no SessionProvider', async ({ page }) => {
    const runtimeErrors: string[] = []

    page.on('pageerror', (error) => {
      runtimeErrors.push(error.message)
    })

    // Aguardar carregamento completo
    await page.waitForLoadState('networkidle')

    // Verificar que não há erro relacionado ao SessionProvider
    const sessionProviderErrors = runtimeErrors.filter((error) =>
      error.includes('SessionProvider') || error.includes('useSession')
    )

    expect(sessionProviderErrors).toHaveLength(0)
  })

  test('deve ter variáveis de ambiente configuradas corretamente', async ({ page }) => {
    // Este teste verifica indiretamente se o NextAuth está configurado
    // Se não houver erro 500, significa que as variáveis estão OK

    const response = await page.goto('/api/auth/providers')

    // Verificar que a API de providers responde com sucesso
    expect(response?.status()).toBe(200)

    // Verificar que Google está listado como provider
    const providers = await response?.json()
    expect(providers).toHaveProperty('google')
  })
})
