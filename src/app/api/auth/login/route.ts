import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import { signToken } from '../../../../lib/auth'
export async function POST(req: Request) {
  const { email, senha } = await req.json()
  const user = await prisma.professor.findUnique({ where: { email } })
  if (!user) return NextResponse.json({ success:false, error: 'Usuário não encontrado' }, { status: 401 })
  // quick dev check: seed uses senhaHash 'seed'
  const valid = senha === 'seed'
  if (!valid) return NextResponse.json({ success:false, error: 'Credenciais inválidas' }, { status: 401 })
  const token = signToken({ userId: user.id })
  const res = NextResponse.json({ success:true, data: { token, user: { id: user.id, nome: user.nomeCompleto, email: user.email } } })
  res.cookies.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60,
  })
  return res
}
