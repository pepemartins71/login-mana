# Maná - Sistema de Autenticação

**Versão:** 2.0.0
**Framework:** Next.js 14 (App Router)
**Autenticação:** NextAuth v4 + Google OAuth

---

## 📋 Descrição

Sistema completo de autenticação para o **Maná**, aplicativo de devocional bíblico. Implementa fluxo completo de login, cadastro e recuperação de senha com Google OAuth 2.0, construído com Next.js 14 e TypeScript.

---

## 🚀 Stack e Tecnologias

| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| **Next.js** | 14.2.18 | Framework React com App Router |
| **TypeScript** | 5.7.3 | Type safety |
| **NextAuth** | 4.24.13 | Autenticação OAuth + JWT |
| **React** | 18.3.1 | Library de UI |
| **Playwright** | 1.58.2 | Testes E2E |
| **ESLint** | 8.57.1 | Linting |

**Fontes:**
- **Lora** (serif, peso 700) - Títulos e display
- **Geist** (sans-serif, pesos 400/500/700) - Corpo e interface

---

## 🏗️ Arquitetura

### App Router (Next.js 14)

```
app/
├── login/                     # Página de login
├── cadastro/                  # Página de cadastro
├── recuperar-senha/           # Página de recuperação de senha
├── dashboard/                 # Página protegida pós-login
├── api/auth/[...nextauth]/    # NextAuth API routes
├── layout.tsx                 # Root layout (SessionProvider)
├── page.tsx                   # Homepage (redireciona para /login)
└── globals.css                # Estilos globais
```

### Componentes Reutilizáveis

```
components/
├── LeftColumn.tsx             # Coluna esquerda (brand + hero)
├── AuthLayout.tsx             # Layout wrapper para auth
├── GoogleButton.tsx           # Botão OAuth Google
├── LogoutButton.tsx           # Botão de logout
└── Providers.tsx              # SessionProvider wrapper
```

### Biblioteca e Configurações

```
lib/
├── auth.ts                    # Configuração NextAuth
└── validations.ts             # Validações de formulário

types/
└── next-auth.d.ts             # Extensões de tipo para NextAuth

middleware.ts                  # Proteção de rotas no Edge
```

---

## ✨ Funcionalidades

### 1. **Login** (`/login`)
- Autenticação com e-mail e senha (mockado)
- Google OAuth (funcionando)
- Validação em tempo real
- Toggle de visibilidade de senha
- Redirect para `/dashboard` após login

### 2. **Cadastro** (`/cadastro`)
- Criação de conta com nome, e-mail e senha
- Google OAuth
- Validação de formato de e-mail
- Senha mínima de 8 caracteres

### 3. **Recuperação de Senha** (`/recuperar-senha`)
- Envio de código por e-mail (mockado)
- Contador de reenvio (59 segundos)
- Campo de código aparece após envio
- Mensagem de confirmação inline
- Botão desabilitado durante contador
- Botão reabilitado após 59s

### 4. **Dashboard** (`/dashboard`)
- **Proteção:** Middleware + Server Component
- **Dados exibidos:**
  - Nome completo
  - E-mail
  - ID do usuário (Google)
  - Status de verificação de e-mail
  - Foto de perfil (100x100px circular)
  - Objeto JSON completo da sessão (debug)
- **Botão de logout** funcional

---

## 🔐 Autenticação

### Fluxo Google OAuth

```
Usuário clica "Continuar com Google"
  ↓
Popup OAuth do Google abre
  ↓
Usuário autentica com credenciais Google
  ↓
Callback para /api/auth/callback/google
  ↓
JWT criado e armazenado em cookie
  ↓
Redirect para /dashboard
  ↓
Dados do usuário exibidos
```

### Estratégia de Sessão

**JWT (JSON Web Token):**
- Sem necessidade de banco de dados
- Serverless-friendly
- Expiração configurável (30 dias padrão)
- Dados adicionais: `id`, `email_verified`

### Proteção de Rotas

**Dupla camada de segurança:**

1. **Middleware (Edge Runtime):**
   - Verifica JWT antes de renderizar
   - Redirect instantâneo se não autenticado

2. **Server Component:**
   - Verifica sessão com `getServerSession()`
   - Proteção definitiva no servidor

---

## 🗂️ Fluxos de Usuário

### Login com Google

1. Acessar `/login`
2. Clicar em "Continuar com Google"
3. Popup do Google abre
4. Selecionar conta Google
5. Redirect para `/dashboard`
6. Dados do usuário exibidos

### Cadastro

1. Acessar `/cadastro`
2. Preencher nome, e-mail e senha
3. Clicar em "Criar conta gratuita"
4. Mensagem de confirmação

### Recuperação de Senha

1. Acessar `/recuperar-senha`
2. Preencher e-mail
3. Clicar em "Enviar código de recuperação"
4. **Mensagem aparece:** "Código enviado para [email]"
5. **Campo de código aparece**
6. **Botão desabilitado por 59s**
7. Após 59s, botão reabilita para reenvio

### Logout

1. Clicar em "Sair" no dashboard
2. Sessão encerrada
3. Redirect para `/login`

---

## 🔑 Variáveis de Ambiente

### Configuração Obrigatória

Criar arquivo `.env` na raiz do projeto:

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
NEXTAUTH_SECRET=sua_secret_key_aqui_base64
```

### Como Obter Credenciais Google

1. Acessar [Google Cloud Console](https://console.cloud.google.com/)
2. Criar projeto ou selecionar existente
3. Navegar para **APIs & Services → Credentials**
4. Criar **OAuth 2.0 Client ID** (Web Application)
5. **Authorized redirect URIs:**
   ```
   http://localhost:3000/api/auth/callback/google
   ```
6. Copiar **Client ID** e **Client Secret**

**Documentação completa:** Ver [`SKILL-GOOGLE.md`](./SKILL-GOOGLE.md)

---

## 🛠️ Como Rodar o Projeto

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:3000**

### Build de Produção

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

---

## 🧪 Testes

### Testes E2E (Playwright)

**Executar todos os testes:**
```bash
npm run test:e2e
```

**Interface visual:**
```bash
npm run test:e2e:ui
```

**Com navegador visível:**
```bash
npm run test:e2e:headed
```

**Relatório HTML:**
```bash
npm run test:e2e:report
```

### Estrutura de Testes

```
tests/e2e/
├── google-auth.spec.ts          # Testes básicos de UI OAuth
├── google-auth-flow.spec.ts     # Testes de fluxo completo
└── recuperar-senha.spec.ts      # Testes de recuperação de senha
```

### Cobertura de Testes

| Suite | Testes | Status |
|-------|--------|--------|
| **google-auth.spec.ts** | 7 testes | ✅ Passando |
| **google-auth-flow.spec.ts** | 6 testes (2 skipped) | ✅ Passando |
| **recuperar-senha.spec.ts** | 14 testes (1 lento) | ✅ Novo |

**Total:** 25 testes E2E implementados

---

## 📁 Estrutura de Arquivos

```
login-mana/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Estilos globais
│   ├── login/page.tsx            # Página de login
│   ├── cadastro/page.tsx         # Página de cadastro
│   ├── recuperar-senha/page.tsx  # Página de recuperação
│   ├── dashboard/page.tsx        # Dashboard protegido
│   └── api/auth/[...nextauth]/   # NextAuth API routes
│       └── route.ts
├── components/                   # Componentes React
│   ├── LeftColumn.tsx
│   ├── AuthLayout.tsx
│   ├── GoogleButton.tsx
│   ├── LogoutButton.tsx
│   └── Providers.tsx
├── lib/                          # Utilitários
│   ├── auth.ts                   # Config NextAuth
│   └── validations.ts            # Validações de formulário
├── types/                        # Tipos TypeScript
│   └── next-auth.d.ts            # Extensões NextAuth
├── tests/                        # Testes E2E
│   └── e2e/
│       ├── google-auth.spec.ts
│       ├── google-auth-flow.spec.ts
│       └── recuperar-senha.spec.ts
├── prompts/                      # Referências de design (Paper)
├── middleware.ts                 # Proteção de rotas
├── next.config.mjs               # Config Next.js
├── tsconfig.json                 # Config TypeScript
├── playwright.config.ts          # Config Playwright
├── package.json                  # Dependências
├── .env                          # Variáveis de ambiente (não versionado)
├── README.md                     # Esta documentação
└── SKILL-GOOGLE.md               # Guia de integração Google OAuth
```

---

## 🎨 Sistema de Design

### Paleta de Cores

| Token | Valor | Uso |
|-------|-------|-----|
| `--bg-primary` | `#100D0B` | Fundo escuro principal |
| `--bg-card` | `#252019` | Fundo do card de formulário |
| `--border-primary` | `#3A2E26` | Bordas e divisores |
| `--text-primary` | `#F4EFE6` | Títulos e texto principal |
| `--text-secondary` | `#8C8276` | Descrições e subtítulos |
| `--text-muted` | `#C5BDB0` | Labels de formulário |
| `--brand-primary` | `#8A1A31` | Cor da marca (logo, links, CTAs) |

### Tipografia

- **Display/Títulos:** Lora (serif) - peso 700
- **Corpo/Interface:** Geist (sans-serif) - pesos 400, 500, 700

---

## 📱 Responsividade

### Breakpoints

| Resolução | Layout | Características |
|-----------|--------|-----------------|
| > 1024px | Duas colunas | Layout desktop original |
| 768px - 1024px | Coluna única | Seções empilhadas verticalmente |
| < 600px | Mobile | Padding reduzido, tipografia menor |

---

## 🔧 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Cria build de produção |
| `npm start` | Executa build de produção |
| `npm run lint` | Executa ESLint |
| `npm run test:e2e` | Executa testes E2E |
| `npm run test:e2e:ui` | Interface visual do Playwright |
| `npm run test:e2e:headed` | Testes com navegador visível |
| `npm run test:e2e:report` | Relatório HTML dos testes |

---

## 🚀 Deploy

### Recomendação: Vercel

O Next.js é otimizado para deploy na [Vercel](https://vercel.com):

1. Conectar repositório GitHub/GitLab/Bitbucket
2. Importar projeto na Vercel
3. Configurar variáveis de ambiente:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `NEXTAUTH_URL` (URL de produção)
   - `NEXTAUTH_SECRET` (gerar novo)
4. Deploy automático!

**URLs de Callback para Produção:**
```
https://seudominio.com/api/auth/callback/google
```

### Outras Plataformas

- **Netlify:** Suporte via plugin Next.js
- **AWS Amplify:** Deploy direto do Git
- **Docker:** Usar Node.js 18+ como base

---

## 🔒 Segurança

### Implementado

✅ HTTPS/TLS (em produção)
✅ JWT com secret criptográfico
✅ Validação de formato de e-mail
✅ Proteção de rotas (Middleware + Server Component)
✅ Google OAuth 2.0 (Authorization Code Flow)
✅ Cookies `httpOnly` e `secure` (NextAuth)

### Recomendações Adicionais

⚠️ **Este é um frontend de referência.** Para produção completa, implemente:

- Validação server-side adicional
- Rate limiting em endpoints de API
- Fluxo de verificação de e-mail
- Hash seguro de senha (bcrypt/Argon2) se usar auth local
- 2FA (Two-Factor Authentication)

---

## 📚 Documentação Adicional

- **[SKILL-GOOGLE.md](./SKILL-GOOGLE.md)** - Guia completo de integração Google OAuth (configuração, callbacks, extensões de tipo, armadilhas e aprendizados práticos)
- **[prompts/](./prompts/)** - Referências de design do Paper

---

## 🐛 Suporte a Navegadores

- **Chrome/Edge:** 90+
- **Firefox:** 88+
- **Safari:** 14+
- **Mobile:** iOS Safari 14+, Chrome Android 90+

---

## 📊 Performance

### Otimizações Implementadas

✅ Fontes auto-hospedadas (next/font)
✅ Zero layout shift (CLS)
✅ Code splitting automático (Next.js)
✅ CSS minificado em produção
✅ JavaScript minificado em produção
✅ Server Components (menos JS no cliente)

---

## 📄 Licença

Especificações de design © Projeto Maná
Código de implementação fornecido como está para uso no projeto.

---

**Construído com Next.js 14 + TypeScript. Projetado para devoção.** 🙏
