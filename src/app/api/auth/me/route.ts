import { NextResponse } from 'next/server'
import { verifyToken } from '../../../../lib/auth'
import { prisma } from '../../../../lib/prisma'

export async function GET(req: Request) {
  const auth = req.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  const payload: any = verifyToken(token)
  if (!payload) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  const user = await prisma.professor.findUnique({ where: { id: payload.userId } })
  if (!user) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 })
  return NextResponse.json({ success: true, data: { id: user.id, nome: user.nomeCompleto, email: user.email } })
}
