import { PrismaClient, Turno, TipoDisciplina } from '@prisma/client'
import bcrypt from 'bcryptjs'
const prisma = new PrismaClient()

async function main() {
  const areas = [
    { nome: 'Saude', cor: '#10B981' },
    { nome: 'Humanas', cor: '#60A5FA' },
    { nome: 'Exatas', cor: '#F97316' },
    { nome: 'Artes', cor: '#A78BFA' },
    { nome: 'Linguagem', cor: '#F59E0B' },
  ]
  for (const a of areas) {
    await prisma.areaEnsino.upsert({
      where: { nome: a.nome },
      update: {},
      create: a
    })
  }

  const disciplinas = [
    { nome: 'Matematica', tipo: 'DISCIPLINAR', cargaHoraria: 5, areaNome: 'Exatas' },
    { nome: 'Fisica', tipo: 'DISCIPLINAR', cargaHoraria: 3, areaNome: 'Exatas' },
    { nome: 'Historia', tipo: 'DISCIPLINAR', cargaHoraria: 4, areaNome: 'Humanas' },
    { nome: 'Portugues', tipo: 'DISCIPLINAR', cargaHoraria: 5, areaNome: 'Linguagem' },
    { nome: 'Artes', tipo: 'INTERDISCIPLINAR', cargaHoraria: 2, areaNome: 'Artes' },
    { nome: 'Biologia', tipo: 'DISCIPLINAR', cargaHoraria: 3, areaNome: 'Saude' },
  ]

  for (const d of disciplinas) {
    const area = await prisma.areaEnsino.findUnique({ where: { nome: d.areaNome } })
    if (!area) continue
    const existing = await prisma.disciplina.findFirst({ where: { nome: d.nome, areaEnsinoId: area.id } })
    if (!existing) {
      await prisma.disciplina.create({
        data: {
          nome: d.nome,
          tipo: d.tipo === 'DISCIPLINAR' ? TipoDisciplina.DISCIPLINAR : TipoDisciplina.INTERDISCIPLINAR,
          cargaHoraria: d.cargaHoraria,
          areaEnsinoId: area.id
        }
      })
    }
  }

  const profs = [
    { nome: 'Ana Silva', email: 'ana@escola.com', senhaHash: 'seed', tempoEscolaMeses: 36, jornadaSemanal: 40, areaNome: 'Linguagem' },
    { nome: 'Carlos Souza', email: 'carlos@escola.com', senhaHash: 'seed', tempoEscolaMeses: 48, jornadaSemanal: 40, areaNome: 'Exatas' },
    { nome: 'Mariana Lima', email: 'mariana@escola.com', senhaHash: 'seed', tempoEscolaMeses: 24, jornadaSemanal: 20, areaNome: 'Humanas' },
    { nome: 'Paulo Mendes', email: 'paulo@escola.com', senhaHash: 'seed', tempoEscolaMeses: 60, jornadaSemanal: 40, areaNome: 'Saude' },
    { nome: 'Beatriz Rocha', email: 'bia@escola.com', senhaHash: 'seed', tempoEscolaMeses: 18, jornadaSemanal: 20, areaNome: 'Artes' },
    { nome: 'Rafael Nunes', email: 'rafa@escola.com', senhaHash: 'seed', tempoEscolaMeses: 12, jornadaSemanal: 20, areaNome: 'Exatas' },
  ]
  for (const p of profs) {
    const area = await prisma.areaEnsino.findUnique({ where: { nome: p.areaNome } })
    await prisma.professor.upsert({
      where: { email: p.email },
      update: {},
      create: {
        nomeCompleto: p.nome,
        email: p.email,
        senhaHash: await bcrypt.hash('123456', 10),
        status: 'ATIVO',
        areaEnsinoId: area ? area.id : null
      }
    })
  }

  const turmas = [
    { nome: '6A', ano: 2025, turno: Turno.MANHA, capacidade: 28 },
    { nome: '7B', ano: 2025, turno: Turno.MANHA, capacidade: 30 },
    { nome: '8A', ano: 2025, turno: Turno.TARDE, capacidade: 32 },
    { nome: '9C', ano: 2025, turno: Turno.TARDE, capacidade: 26 },
  ]
  for (const t of turmas) {
    const exists = await prisma.turma.findFirst({ where: { nome: t.nome } })
    if (!exists) await prisma.turma.create({ data: t })
  }

  console.log('seed: done')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
