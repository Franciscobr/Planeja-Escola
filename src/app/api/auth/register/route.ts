import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { nome, email, senha, areaEnsinoId, jornadaSemanal } = body
    const senhaHash = await bcrypt.hash(senha, 12)
    const user = await prisma.professor.create({
      data: { nomeCompleto: nome, email, senhaHash, jornadaSemanal, tempoEscolaMeses: 0, areaEnsinoId }
    })
    return NextResponse.json({ success: true, data: { id: user.id, email: user.email } }, { status: 201 })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 400 })
  }
}
