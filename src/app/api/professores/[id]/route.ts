import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id)
  const item = await prisma.professor.findUnique({ where: { id }, include: { areaEnsino: true } })
  if (!item) return NextResponse.json({ success:false, error: 'Professor não encontrado' }, { status: 404 })
  return NextResponse.json({ success:true, data: item })
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    const id = Number(resolvedParams.id)
    const body = await req.json()
    const updateData: any = { nome: body.nome, email: body.email, tempoEscolaMeses: body.tempoEscolaMeses, jornadaSemanal: body.jornadaSemanal, areaEnsinoId: body.areaEnsinoId || null, turnoPreferido: body.turnoPreferido || null, diaFolga1: body.diaFolga1 || null, diaFolga2: body.diaFolga2 || null, aceitaHorasExtras: body.aceitaHorasExtras || false, reduzido: body.reduzido || false }
    if (body.senha) updateData.senhaHash = await bcrypt.hash(body.senha, 10)
    const updated = await prisma.professor.update({ where: { id }, data: updateData })
    return NextResponse.json({ success:true, data: updated })
  } catch (e: any) {
    return NextResponse.json({ success:false, error: e.message }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    const id = Number(resolvedParams.id)
    await prisma.professor.delete({ where: { id } })
    return NextResponse.json({ success:true })
  } catch (e: any) {
    return NextResponse.json({ success:false, error: e.message }, { status: 500 })
  }
}
