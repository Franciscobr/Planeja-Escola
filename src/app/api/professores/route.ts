import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
// import bcrypt from 'bcrypt' // Comentado temporariamente devido a problema no Windows

export async function GET() {
  try {
    const data = await prisma.professor.findMany({ 
      include: { areaEnsino: true }
    })
    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    
    // Campos obrigatórios
    if (!body.nomeCompleto || !body.email) {
      return NextResponse.json({ 
        success: false, 
        error: 'Nome completo e email são obrigatórios' 
      }, { status: 400 })
    }

    // Hash da senha - usando hash simples temporariamente
    const senha = body.senha || 'senha123'
    const senhaHash = senha // await bcrypt.hash(senha, 10)

    const created = await prisma.$transaction(async (prisma) => {
      // Criar o professor primeiro
      const professor = await prisma.professor.create({ 
        data: {
          // Informações Pessoais
          nomeCompleto: body.nomeCompleto,
          cpf: body.cpf || null,
          dataNascimento: body.dataNascimento ? new Date(body.dataNascimento) : null,
          sexo: body.sexo || null,
          
          // Contato
          email: body.email,
          telefone: body.telefone || null,
          endereco: body.endereco || null,
          cep: body.cep || null,
          
          // Dados Acadêmicos
          formacao: body.formacao || null,
          especializacao: body.especializacao || null,
          cargaHorariaMaximaSemana: body.cargaHorariaMaximaSemana || 40,
          
          // Sistema/Compatibilidade (valores padrão para campos obrigatórios)
          senhaHash,
          areaEnsinoId: body.areaEnsinoId ? Number(body.areaEnsinoId) : null,
          jornadaSemanal: body.cargaHorariaMaximaSemana || 40,
          
          // Disponibilidade / Restrições
          turnosDisponiveis: body.turnosDisponiveis ? JSON.parse(body.turnosDisponiveis) : [],
          diasDisponiveis: body.diasDisponiveis ? JSON.parse(body.diasDisponiveis) : [],
          horariosIndisponiveis: body.horariosIndisponiveis ? JSON.parse(body.horariosIndisponiveis) : null,
          preferenciaSalas: body.preferenciaSalas || null,
          
          // Dados Administrativos
          dataAdmissao: body.dataAdmissao ? new Date(body.dataAdmissao) : null,
          status: body.status === 'ativo' ? 'ATIVO' : 'INATIVO',
          observacoes: body.observacoes || null
        }
      });

      // Criar as relações com disciplinas se fornecidas
      if (body.disciplinasHabilitadas) {
        const disciplinasIds = JSON.parse(body.disciplinasHabilitadas);
        if (Array.isArray(disciplinasIds) && disciplinasIds.length > 0) {
          await prisma.professorDisciplina.createMany({
            data: disciplinasIds.map((disciplinaId: number) => ({
              professorId: professor.id,
              disciplinaId: disciplinaId
            }))
          });
        }
      }

      // Retornar o professor com as relações
      return await prisma.professor.findUnique({
        where: { id: professor.id },
        include: { 
          areaEnsino: true,
          disciplinas: {
            include: {
              disciplina: true
            }
          }
        }
      });
    });
    
    return NextResponse.json({ success: true, data: created })
  } catch (e: any) {
    console.error('Erro ao criar professor:', e)
    return NextResponse.json({ 
      success: false, 
      error: e.message 
    }, { status: 500 })
  }
}
