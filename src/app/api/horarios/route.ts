import { NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

// GET: filter by turmaId or professorId
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const turmaId = searchParams.get('turmaId')
  const professorId = searchParams.get('professorId')
  const where: any = {}
  if (turmaId) where.turmaId = Number(turmaId)
  if (professorId) where.professorId = Number(professorId)
  const data = await prisma.horario.findMany({ where, include: { turma: true, disciplina: true, professor: true } })
  return NextResponse.json({ success: true, data })
}

// POST: batch save
export async function POST(req: Request) {
  try {
    const { horarios } = await req.json()
    if (!Array.isArray(horarios)) throw new Error('horarios deve ser array')
    // simplistic: delete + createMany by turma
    const turmaIds = [...new Set(horarios.map((h: any) => h.turmaId))]
    await prisma.$transaction([
      ...turmaIds.map(tid => prisma.horario.deleteMany({ where: { turmaId: tid } })),
      prisma.horario.createMany({ data: horarios })
    ])
    return NextResponse.json({ success: true })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 400 })
  }
}
