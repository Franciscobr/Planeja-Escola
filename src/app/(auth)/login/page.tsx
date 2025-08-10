'use client'
import { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { AtSign, Lock, Eye, EyeOff, Star } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('/api/auth/login', { email, senha, remember })
      // Persist token for client requests (cookie is set HttpOnly on server)
      localStorage.setItem('token', res.data?.data?.token || '')
      router.push('/dashboard')
    } catch (err: any) {
      const serverMsg = err?.response?.data?.error || err?.message
      setError(serverMsg || 'Credenciais inválidas. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        {/* Coluna do formulário */}
        <div className="p-8 md:p-10">
          {/* Logo simples */}
          <div className="mb-8">
            <div className="h-9 w-9 rounded-full bg-blue-600/10 dark:bg-blue-600/20 flex items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Entrar na sua conta</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Bem-vindo(a) de volta, informe seus dados</p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="email">Endereço de e-mail *</label>
              <div className="relative">
                <AtSign className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="email"
                  className="pl-10 w-full rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  placeholder="nome@empresa.com"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="password">Senha *</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="password"
                  className="pl-10 pr-10 w-full rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                  placeholder="••••••••"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={senha}
                  onChange={e => setSenha(e.target.value)}
                  required
                  aria-invalid={!!error}
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Esconder senha' : 'Mostrar senha'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  onClick={() => setShowPassword(v => !v)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 text-blue-600 focus:ring-blue-500 dark:focus:ring-blue-400"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="text-gray-700 dark:text-gray-300">Manter conectado</span>
              </label>
              <Link href="#" className="text-blue-600 dark:text-blue-400 hover:underline">Esqueci minha senha</Link>
            </div>

            {error && (
              <div className="text-sm text-red-600 dark:text-red-400 text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading || !email || !senha}
              className="w-full inline-flex items-center justify-center rounded bg-blue-600 dark:bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Entrando…' : 'Entrar'}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" />
              OU
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" />
            </div>

            {/* Social buttons (placeholders) */}
            <div className="grid grid-cols-3 gap-3">
              <button type="button" className="w-full rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-gray-600">Google</button>
              <button type="button" className="w-full rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-gray-600">Facebook</button>
              <button type="button" className="w-full rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-gray-600">X</button>
            </div>

            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Ainda não tem conta?{' '}
              <Link href="#" className="text-gray-900 dark:text-gray-100 font-medium underline-offset-4 hover:underline">Criar conta</Link>
            </p>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-500">© PlanejaEscola. Todos os direitos reservados.</p>
        </div>

        {/* Coluna da imagem / depoimento */}
        <div
          className="relative hidden md:block"
          style={{
            backgroundImage: 'url(/images/auth/login-hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {/* Overlay para efeito */}
          <div className="absolute inset-0 bg-black/30 dark:bg-black/50" />
          <div className="absolute left-8 right-8 bottom-8 text-white drop-shadow-sm">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-300 fill-yellow-300" />
              ))}
            </div>
            <p className="text-2xl font-semibold leading-snug">
              Organização escolar é a base para o sucesso dos alunos e professores.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
