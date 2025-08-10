import { prisma } from '../../lib/prisma'

export interface GeneratePayload {
  turmaIds?: number[]
  force?: boolean
  maxIterations?: number
}

/**
 * Simple, modular generator skeleton implementing staged assignment.
 * Hard constraints referenced (doc):
 * - No two classes for same professor at same slot.
 * - Respect professor weekly load and folgas, no extras if reduzido.
 * - DISCIPLINAR must match professor area. Respect DiaAC.
 * - Valid slots only.
 * Soft constraints (to score later): compact blocks, uniform distribution, avoid long sequences, prefer higher tenure.
 */
export async function generateSchedule(opts: GeneratePayload = {}) {
  const { turmaIds, force = false, maxIterations = 200 } = opts

  // Stage 0: Load data
  const turmas = await prisma.turma.findMany({
    where: turmaIds && turmaIds.length ? { id: { in: turmaIds } } : undefined,
    include: { disciplinas: { include: { disciplina: true } } },
  })
  const professores = await prisma.professor.findMany({ include: { disciplinas: true } })
  const areas = await prisma.areaEnsino.findMany()
  const diaAC = await prisma.diaAC.findMany()

  // Stage 1: Build slots (placeholder)
  const slots: any[] = []
  // For each turma, create a weekly grid of slots based on turnos (simplified: 5 days x 5 slots)
  for (const t of turmas) {
    for (let dia = 0; dia < 5; dia++) {
      for (let s = 0; s < 5; s++) {
        slots.push({ turmaId: t.id, diaSemana: dia, slotIndex: s })
      }
    }
  }

  // Stage 2: Allocate disciplines to slots (very naive spread)
  const allocs: { turmaId: number; diaSemana: number; slotIndex: number; disciplinaId: number; professorId?: number }[] = []
  for (const t of turmas) {
    const needed: number[] = []
    for (const td of t.disciplinas) {
      for (let i = 0; i < td.disciplina.cargaHoraria; i++) needed.push(td.disciplinaId)
    }
    let cursor = 0
    for (let dia = 0; dia < 5 && cursor < needed.length; dia++) {
      for (let s = 0; s < 5 && cursor < needed.length; s++) {
        allocs.push({ turmaId: t.id, diaSemana: dia, slotIndex: s, disciplinaId: needed[cursor++] })
      }
    }
  }

  // Stage 3: Assign professors heuristically (placeholder: first eligible)
  for (const a of allocs) {
    const eligible = professores.filter((p: any) => p.disciplinas.some((d: any) => d.disciplinaId === a.disciplinaId))
    a.professorId = eligible[0]?.id
  }

  // Stage 4: Persist (optionally clear existing)
  if (force) {
    await prisma.horario.deleteMany({ where: turmaIds && turmaIds.length ? { turmaId: { in: turmaIds } } : undefined })
  }
  if (allocs.length) {
    await prisma.horario.createMany({
      data: allocs.map(a => ({
        turmaId: a.turmaId,
        disciplinaId: a.disciplinaId,
        professorId: a.professorId,
        diaSemana: a.diaSemana as any,
        slotIndex: a.slotIndex,
      })),
      skipDuplicates: true,
    })
  }

  return { success: true, score: 0, logs: ['skeleton run'], count: allocs.length }
}
