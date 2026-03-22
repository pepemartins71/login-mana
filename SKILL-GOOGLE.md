# SKILL-GOOGLE — Integração com Google OAuth no Next.js

**Data:** 2026-03-20
**Versão do Projeto:** 2.0.0
**Next.js:** 14.2.18
**NextAuth:** 4.24.13

---

## 📋 Visão Geral

Este documento registra **como a integração com Google OAuth foi implementada neste projeto Next.js**, incluindo configurações reais, decisões técnicas e aprendizados práticos que não estão óbvios na documentação oficial.

### O que foi implementado:

✅ **Google OAuth 2.0** via NextAuth v4
✅ **JWT Session Strategy** (serverless-friendly)
✅ **Server Components** com `getServerSession()`
✅ **Client Components** com `useSession()` onde necessário
✅ **Middleware de Proteção** de rotas no Edge Runtime
✅ **Extensões de Tipo TypeScript** para Session e JWT
✅ **Dashboard** exibindo dados do usuário autenticado

---

## 🚀 Passo a Passo da Configuração

### 1. Google Cloud Console

#### 1.1 Criar Projeto
1. Acessar [Google Cloud Console](https://console.cloud.google.com/)
2. Criar novo projeto ou selecionar existente
3. Nome sugerido: `Maná - Auth` (ou nome do seu app)

#### 1.2 Configurar OAuth Consent Screen
1. Navegar para **APIs & Services → OAuth consent screen**
2. Selecionar **External** (para testes públicos)
3. Preencher:
   - **App name:** Maná
   - **User support email:** seu-email@exemplo.com
   - **Developer contact:** seu-email@exemplo.com
4. Adicionar scopes (opcional para MVP):
   - `email`
   - `profile`
   - `openid`
5. Salvar e continuar

#### 1.3 Criar Credenciais OAuth 2.0
1. Navegar para **APIs & Services → Credentials**
2. Clicar em **+ CREATE CREDENTIALS → OAuth 2.0 Client ID**
3. Selecionar **Application type:** Web application
4. **Name:** Maná - Web Client (ou qualquer nome)
5. **Authorized JavaScript origins:**
   ```
   http://localhost:3000
   ```
6. **Authorized redirect URIs:**
   ```
   http://localhost:3000/api/auth/callback/google
   ```
   ⚠️ **IMPORTANTE:** Esta URL é EXATA. NextAuth espera este padrão.

7. Clicar em **CREATE**
8. Copiar:
   - **Client ID** → `GOOGLE_CLIENT_ID`
   - **Client Secret** → `GOOGLE_CLIENT_SECRET`

#### 1.4 URLs para Produção
Quando fizer deploy, adicione também:
```
https://seudominio.com
https://seudominio.com/api/auth/callback/google
```

---

### 2. Instalação e Configuração do next-auth

#### 2.1 Instalar Dependência

```bash
npm install next-auth@^4.24.13
```

**Versão Instalada no Projeto:** `4.24.13`

#### 2.2 Criar Arquivo de Configuração

**Arquivo:** `lib/auth.ts`

```typescript
import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: 'consent',           // Força popup de consentimento
          access_type: 'offline',      // Permite refresh tokens
          response_type: 'code',       // Authorization Code Flow (mais seguro)
        },
      },
    }),
  ],
  pages: {
    signIn: '/login',    // Página customizada de login
    error: '/login',     // Redireciona erros para login
  },
  session: {
    strategy: 'jwt',     // JWT (serverless-friendly, sem banco de dados)
  },
  secret: process.env.NEXTAUTH_SECRET,  // Chave para criptografar tokens
  debug: process.env.NODE_ENV === 'development',  // Debug apenas em dev
  callbacks: {
    async signIn({ user, account, profile }) {
      // Log de tentativa de login bem-sucedida
      if (account?.provider === 'google') {
        console.log('🔐 Google Sign-In Attempt:', {
          provider: account.provider,
          email: user.email,
        })
      }
      return true  // Permite login
    },

    async jwt({ token, user, account, profile }) {
      // Incluir dados adicionais no token JWT
      if (account && user) {
        token.id = user.id
        token.email_verified = (profile as any)?.email_verified || false
      }
      return token
    },

    async session({ session, token }) {
      // Expor dados adicionais na sessão do cliente
      if (session.user) {
        session.user.id = token.id as string
        session.user.email_verified = token.email_verified as boolean
      }
      return session
    },

    async redirect({ url, baseUrl }) {
      // Após login bem-sucedido, redirecionar para dashboard
      if (url.startsWith('/')) return `${baseUrl}${url}`
      else if (new URL(url).origin === baseUrl) return url
      return `${baseUrl}/dashboard`
    },
  },
}
```

---

### 3. Configuração dos Callbacks JWT e Session

#### 3.1 Callback `jwt`
**Executado:** Sempre que um JWT é criado ou atualizado

```typescript
async jwt({ token, user, account, profile }) {
  // 'user' está disponível apenas no primeiro sign-in
  if (account && user) {
    token.id = user.id  // Adiciona ID do usuário ao token
    token.email_verified = (profile as any)?.email_verified || false
  }
  return token
}
```

**Por que isso é importante:**
- O JWT é o que persiste entre requisições (strategy: 'jwt')
- Dados adicionados aqui ficam disponíveis em `session`
- Google retorna `sub` (subject) como ID do usuário

#### 3.2 Callback `session`
**Executado:** Sempre que `getServerSession()` ou `useSession()` é chamado

```typescript
async session({ session, token }) {
  if (session.user) {
    session.user.id = token.id as string  // ← Acessa como PROPRIEDADE
    session.user.email_verified = token.email_verified as boolean
  }
  return session
}
```

⚠️ **ARMADILHA #1:** `token.id` é uma **propriedade**, não uma função!
```typescript
// ❌ ERRADO
session.user.id = token.id()  // TypeError: token.id is not a function

// ✅ CORRETO
session.user.id = token.id
```

---

### 4. Variáveis de Ambiente

**Arquivo:** `.env` (raiz do projeto)

```bash
# ============================================
# GOOGLE OAUTH CREDENTIALS (OBRIGATÓRIO)
# ============================================
# Obtenha em: https://console.cloud.google.com/apis/credentials
GOOGLE_CLIENT_ID=seu_client_id_aqui.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=seu_client_secret_aqui

# ============================================
# NEXTAUTH CONFIGURATION (OBRIGATÓRIO)
# ============================================
# URL base da aplicação (mude para seu domínio em produção)
NEXTAUTH_URL=http://localhost:3000

# Chave secreta para criptografia de tokens JWT
# Gere uma nova com: openssl rand -base64 32
NEXTAUTH_SECRET=wZmsIgMYJpqYStaObmxbt+GUjWkNp6QJ2jksmSEJ+FI=
```

⚠️ **IMPORTANTE:**
- **NUNCA** faça commit do `.env` no Git
- Adicione `.env` no `.gitignore`
- Em produção, use variáveis de ambiente do serviço de hosting (Vercel, AWS, etc.)
- Gere novo `NEXTAUTH_SECRET` para produção

---

### 5. Proteção de Rotas com Middleware

**Arquivo:** `middleware.ts` (raiz do projeto)

```typescript
import { withAuth } from 'next-auth/middleware'

export default withAuth({
  pages: {
    signIn: '/login',  // Redireciona para esta página se não autenticado
  },
})

export const config = {
  matcher: ['/dashboard/:path*']  // Protege /dashboard e sub-rotas
}
```

**Como funciona:**
1. Requisição chega ao Edge Runtime (antes do servidor Node.js)
2. Middleware verifica se há JWT válido
3. Se não houver, redireciona para `/login`
4. Se houver, permite acesso à rota

**Benefícios:**
- ✅ Proteção no Edge (mais rápido que Server Component)
- ✅ Não renderiza página antes de verificar auth
- ✅ Reduz carga no servidor principal

---

### 6. Tipagem TypeScript

#### 6.1 Problema: Session não tem `id` por padrão

Por padrão, `Session.user` do NextAuth não inclui `id`:

```typescript
interface Session {
  user?: {
    name?: string | null
    email?: string | null
    image?: string | null
    // ❌ 'id' não existe aqui por padrão
  }
}
```

#### 6.2 Solução: Extensões de Módulo

**Arquivo:** `types/next-auth.d.ts`

```typescript
import 'next-auth'
import 'next-auth/jwt'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string                    // ← Adiciona 'id'
      name?: string | null
      email?: string | null
      image?: string | null
      email_verified?: boolean      // ← Adiciona 'email_verified'
    }
  }

  interface User {
    id: string
    email_verified?: boolean
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    email_verified?: boolean
  }
}
```

**Agora você pode:**
```typescript
const session = await getServerSession(authOptions)
console.log(session.user.id)  // ✅ TypeScript reconhece 'id'
```

⚠️ **ARMADILHA #2:** O arquivo deve estar em `types/` ou ser referenciado em `tsconfig.json` → `"include"`

---

## 📁 Configuração Atual do Projeto

### Arquivo 1: `app/api/auth/[...nextauth]/route.ts`

```typescript
import NextAuth from 'next-auth'
import { authOptions } from '@/lib/auth'

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
```

**Por que esse formato:**
- Next.js 14 App Router usa Route Handlers
- `[...nextauth]` = catch-all route para todas as rotas do NextAuth
- Exporta `GET` e `POST` (NextAuth usa ambos)

---

### Arquivo 2: `components/GoogleButton.tsx`

```typescript
'use client'

import { signIn, useSession } from 'next-auth/react'
import { useEffect } from 'react'

export default function GoogleButton() {
  const { data: session, status } = useSession()

  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      console.log('✅ Login com Google - Dados do Usuário:', {
        id: session.user.id,
        nome: session.user.name,
        email: session.user.email,
        url_imagem: session.user.image,
        email_verified: session.user.email_verified,
      })
    }
  }, [status, session])

  const handleGoogleSignIn = () => {
    signIn('google', {
      callbackUrl: '/dashboard',
      redirect: true
    })
  }

  return (
    <button
      type="button"
      className="btn-social"
      onClick={handleGoogleSignIn}
      aria-label="Continuar com o Google"
    >
      {/* SVG do Google */}
      <span>Continuar com o Google</span>
    </button>
  )
}
```

---

### Arquivo 3: `app/dashboard/page.tsx` (Server Component)

```typescript
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import LogoutButton from '@/components/LogoutButton'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/login')  // Server-side redirect
  }

  const { name, email, image, id, email_verified } = session.user

  return (
    <div>
      <h1>✅ Login com Google Realizado com Sucesso!</h1>
      <p>Nome: {name}</p>
      <p>E-mail: {email}</p>
      <p>ID: {id}</p>
      <p>E-mail Verificado: {email_verified ? '✅ Sim' : '❌ Não'}</p>
      {image && <img src={image} alt="Foto de perfil" />}
      <LogoutButton />
    </div>
  )
}
```

---

### Arquivo 4: `components/LogoutButton.tsx` (Client Component)

```typescript
'use client'

import { signOut } from 'next-auth/react'

export default function LogoutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: '/login' })}>
      🚪 Sair e Voltar para Login
    </button>
  )
}
```

---

### Arquivo 5: `app/layout.tsx` (SessionProvider)

```typescript
import Providers from '@/components/Providers'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

**Arquivo 6: `components/Providers.tsx`**

```typescript
'use client'

import { SessionProvider } from 'next-auth/react'

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>
}
```

---

## 🧪 Arquivos de Teste

### Estrutura de Testes E2E (Playwright)

```
tests/
└── e2e/
    ├── google-auth.spec.ts          # Testes básicos de UI
    ├── google-auth-flow.spec.ts     # Testes de fluxo completo
    └── recuperar-senha.spec.ts      # Testes de recuperação de senha
```

### Cobertura de Testes

| Teste | Descrição |
|-------|-----------|
| ✅ Renderização do botão Google | Valida UI e ícone SVG |
| ✅ Atributos de acessibilidade | ARIA labels, roles |
| ✅ Clique inicia fluxo OAuth | Popup ou redirecionamento |
| ✅ API `/api/auth/providers` | Lista Google como provider |
| ✅ Proteção de rota /dashboard | Redireciona se não autenticado |
| ⏭️ Login completo (skipped) | Requer autenticação real |

---

## ⚠️ Armadilhas e Aprendizados Essenciais

### 🔥 Manha #1: `token.id` é propriedade, não função

**Problema:** Erro `JWT_SESSION_ERROR: token.id is not a function`

**Causa:**
```typescript
// ❌ ERRADO
session.user.id = token.id()  // Tentando chamar como função
```

**Solução:**
```typescript
// ✅ CORRETO
session.user.id = token.id  // Acessar como propriedade
```

**Por que acontece:** Confusão com APIs que usam getters. No NextAuth, `token` é um objeto plano.

---

### 🔥 Manha #2: `getServerSession` vs `useSession`

| Contexto | Ferramenta | Onde usar |
|----------|------------|-----------|
| **Server Component** | `getServerSession(authOptions)` | Dashboard, páginas protegidas |
| **Client Component** | `useSession()` hook | Botões, menus, UI interativa |

**Exemplo CORRETO:**

```typescript
// ✅ Server Component (app/dashboard/page.tsx)
export default async function DashboardPage() {
  const session = await getServerSession(authOptions)  // Server-side
  if (!session) redirect('/login')
  return <div>...</div>
}

// ✅ Client Component (components/ProfileMenu.tsx)
'use client'
export default function ProfileMenu() {
  const { data: session } = useSession()  // Client-side
  return <div>{session?.user?.name}</div>
}
```

**Erro COMUM:**
```typescript
// ❌ ERRADO - Client Component usando dashboard protegido
'use client'
export default function DashboardPage() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <div>Carregando...</div>  // ← Usuário vê isso primeiro
  }

  if (!session) {
    redirect('/login')  // ← Redirect acontece APÓS render
  }
}
```

**Por que é ruim:**
- Usuário vê "Carregando..." mesmo autenticado
- Race condition: redirect pode acontecer durante loading
- Menos performático (client-side check)

---

### 🔥 Manha #3: Middleware + Server Component = Proteção Dupla

**Melhor Prática:**

```typescript
// middleware.ts - Proteção no Edge (primeira linha de defesa)
export default withAuth({ pages: { signIn: '/login' } })
export const config = { matcher: ['/dashboard/:path*'] }

// app/dashboard/page.tsx - Proteção no Server Component (segunda linha)
export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user) redirect('/login')  // Redundante, mas seguro
  // ...
}
```

**Por que dupla proteção:**
- Middleware: Rápido (Edge), mas pode falhar se configurado errado
- Server Component: Definitivo, sempre executa no servidor
- Defense in depth (segurança em camadas)

---

### 🔥 Manha #4: URLs no Google Cloud Console

**❌ ERRADO:**
```
http://localhost:3000/api/auth/google/callback  ← Não funciona!
http://localhost:3000/auth/callback/google      ← Não funciona!
```

**✅ CORRETO:**
```
http://localhost:3000/api/auth/callback/google  ← Padrão NextAuth
```

**Formato:** `/api/auth/callback/{provider}`

---

### 🔥 Manha #5: Debug Mode em Produção

**❌ NUNCA:**
```typescript
export const authOptions: NextAuthOptions = {
  debug: true,  // ← Expõe informações sensíveis em produção!
}
```

**✅ SEMPRE:**
```typescript
export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === 'development',  // ← Apenas em dev
}
```

**Logs que aparecem com `debug: true`:**
- Tokens JWT completos
- Client secrets
- URLs de callback
- Dados do usuário

---

### 🔥 Manha #6: Extensões de Tipo TypeScript

**Problema:** `session.user.id` dá erro TypeScript

**Solução:** Criar `types/next-auth.d.ts` (já mostrado acima)

**Detalhe importante:** O arquivo **deve** estar em:
1. Pasta `types/` na raiz, OU
2. Referenciado em `tsconfig.json` → `"include": ["**/*.d.ts"]`

Se não funcionar, reinicie o TypeScript server no VS Code:
- `Ctrl/Cmd + Shift + P` → "TypeScript: Restart TS Server"

---

### 🔥 Manha #7: `prompt: 'consent'` Sempre Mostra Popup

```typescript
GoogleProvider({
  authorization: {
    params: {
      prompt: 'consent',  // ← Força popup SEMPRE
    },
  },
})
```

**Comportamento:**
- Com `prompt: 'consent'`: Popup aparece toda vez
- Sem `prompt: 'consent'`: Popup só aparece na primeira vez

**Quando usar:**
- **Com:** Para testar autenticação repetidamente (dev)
- **Sem:** Para UX melhor em produção (silent sign-in se já autenticado)

---

### 🔥 Manha #8: Session Persiste por 30 dias (padrão)

**Configuração padrão:**
```typescript
session: {
  strategy: 'jwt',
  maxAge: 30 * 24 * 60 * 60,  // 30 dias (padrão do NextAuth)
}
```

**Para alterar:**
```typescript
session: {
  strategy: 'jwt',
  maxAge: 7 * 24 * 60 * 60,  // 7 dias
}
```

---

## 📚 Referências

- [NextAuth.js Documentation](https://next-auth.js.org/getting-started/introduction)
- [Next.js 14 App Router](https://nextjs.org/docs/app)
- [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)
- [TypeScript Module Augmentation](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation)

---

**Implementado com precisão. Documentado para manutenção.** 🔐
