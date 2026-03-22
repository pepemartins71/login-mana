import { redirect } from 'next/navigation'

/**
 * Homepage - Redireciona para /login
 */
export default function HomePage() {
  redirect('/login')
}
