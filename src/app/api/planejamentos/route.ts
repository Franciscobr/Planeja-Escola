import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const anoLetivo = searchParams.get('anoLetivo')
    const periodo = searchParams.get('periodo')
    const areaId = searchParams.get('areaId')

    // Por enquanto, retornamos disciplinas como base para planejamentos
    const where: any = {}
    
    if (areaId) {
      where.areaEnsinoId = parseInt(areaId)
    }

    const disciplinas = await prisma.disciplina.findMany({
      where,
      include: {
        areaEnsino: true
      },
      orderBy: {
        nome: 'asc'
      }
    })

    // Simular planejamentos baseados nas disciplinas
    const planejamentos = disciplinas.map(disciplina => ({
      id: disciplina.id,
      titulo: `Planejamento de ${disciplina.nome}`,
      disciplina: disciplina,
      periodo: periodo || '1',
      anoLetivo: parseInt(anoLetivo || '2024'),
      objetivos: `Objetivos de aprendizagem para ${disciplina.nome}`,
      conteudos: 'Conteúdos programáticos da disciplina',
      metodologia: 'Metodologias de ensino aplicadas',
      status: 'PENDENTE',
      createdAt: new Date()
    }))

    return NextResponse.json({
      success: true,
      data: planejamentos
    })
  } catch (error) {
    console.error('Erro ao buscar planejamentos:', error)
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Por enquanto, retornamos um objeto simulado
    const planejamento = {
      id: Date.now(),
      titulo: data.titulo,
      disciplinaId: parseInt(data.disciplinaId),
      periodo: data.periodo,
      anoLetivo: data.anoLetivo,
      objetivos: data.objetivos,
      conteudos: data.conteudos,
      metodologia: data.metodologia,
      status: 'PENDENTE',
      createdAt: new Date(),
      disciplina: await prisma.disciplina.findUnique({
        where: { id: parseInt(data.disciplinaId) },
        include: { areaEnsino: true }
      })
    }

    return NextResponse.json({
      success: true,
      data: planejamento
    })
  } catch (error) {
    console.error('Erro ao criar planejamento:', error)
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
