import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
export async function GET() {
  const professores = await prisma.professor.count()
  const disciplinas = await prisma.disciplina.count()
  const turmas = await prisma.turma.count()
  return NextResponse.json({ professores, disciplinas, turmas })
}
