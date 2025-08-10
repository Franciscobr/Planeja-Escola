'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { User, Phone, GraduationCap, Calendar, Building, Save, X, Clock, AlertTriangle } from 'lucide-react'

interface Area {
  id: number
  nome: string
}

export default function NovoProfessorPage() {
  const router = useRouter()
  
  // Constantes para horários da escola
  const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
  const periodosEscola = [
    '07:00-07:50', '07:50-08:40', '08:40-09:30', 
    '09:50-10:40', '10:40-11:30', '11:30-12:20',
    '13:00-13:50', '13:50-14:40', '14:40-15:30',
    '15:50-16:40', '16:40-17:30', '17:30-18:20',
    '19:00-19:50', '19:50-20:40', '20:40-21:30'
  ]
  const salasDisponiveis = [
    'Sala de Aula Padrão', 'Laboratório de Informática', 'Laboratório de Ciências',
    'Biblioteca', 'Quadra Esportiva', 'Auditório', 'Sala de Artes', 'Sala de Música'
  ]
  
  const [form, setForm] = useState({
    nomeCompleto: '',
    matricula: '',
    email: '',
    emailInstitucional: '',
    cpf: '',
    dataNascimento: '',
    sexo: '',
    telefone: '',
    endereco: '',
    cep: '',
    formacao: '',
    especializacao: '',
    areasEnsinoIds: [] as number[],
    disciplinasHabilitadas: [] as number[],
    cargaHorariaMaximaSemana: 40,
    turnosDisponiveis: [] as string[],
    diasDisponiveis: [] as string[],
    // Disponibilidade / Restrições completa
    diasHorariosDisponiveis: {} as {[dia: string]: string[]},
    limiteAulasPorDia: 6,
    diasFolga: [] as string[],
    preferenciaSalas: [] as string[],
    disciplinasPermitidas: [] as number[],
    restricoesEspeciais: {
      naoDiasConsecutivos: false,
      naoPrimeiraAula: false,
      naoUltimaAula: false,
      observacoes: ''
    },
    prioridadeAlocacao: 3,
    disponibilidadeExtra: {} as {[dia: string]: string[]},
    dataIngressoEscola: '',
    status: 'ativo',
    observacoes: ''
  })

  const [areas, setAreas] = useState<Area[]>([])
  const [disciplinas, setDisciplinas] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Buscar áreas
    fetch('/api/areas')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAreas(data)
        } else if (data && Array.isArray(data.data)) {
          setAreas(data.data)
        } else {
          setAreas([])
        }
      })
      .catch(err => {
        console.error('Erro ao carregar áreas:', err)
        setAreas([])
      })

    // Buscar disciplinas
    fetch('/api/disciplinas')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setDisciplinas(data)
        } else if (data && Array.isArray(data.data)) {
          setDisciplinas(data.data)
        } else {
          setDisciplinas([])
        }
      })
      .catch(err => {
        console.error('Erro ao carregar disciplinas:', err)
        setDisciplinas([])
      })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        nomeCompleto: form.nomeCompleto,
        matricula: form.matricula,
        email: form.email,
        emailInstitucional: form.emailInstitucional || null,
        cpf: form.cpf || null,
        dataNascimento: form.dataNascimento ? new Date(form.dataNascimento).toISOString() : null,
        sexo: form.sexo || null,
        telefone: form.telefone || null,
        endereco: form.endereco || null,
        cep: form.cep || null,
        formacao: form.formacao || null,
        especializacao: form.especializacao || null,
        areasEnsinoIds: JSON.stringify(form.areasEnsinoIds),
        disciplinasHabilitadas: JSON.stringify(form.disciplinasHabilitadas),
        cargaHorariaMaximaSemana: form.cargaHorariaMaximaSemana,
        turnosDisponiveis: JSON.stringify(form.turnosDisponiveis),
        diasDisponiveis: JSON.stringify(form.diasDisponiveis),
        // Novos campos de disponibilidade
        diasHorariosDisponiveis: JSON.stringify(form.diasHorariosDisponiveis),
        limiteAulasPorDia: form.limiteAulasPorDia,
        diasFolga: JSON.stringify(form.diasFolga),
        preferenciaSalas: JSON.stringify(form.preferenciaSalas),
        disciplinasPermitidas: JSON.stringify(form.disciplinasPermitidas),
        restricoesEspeciais: JSON.stringify(form.restricoesEspeciais),
        prioridadeAlocacao: form.prioridadeAlocacao,
        disponibilidadeExtra: JSON.stringify(form.disponibilidadeExtra),
        dataIngressoEscola: form.dataIngressoEscola ? new Date(form.dataIngressoEscola).toISOString() : null,
        status: form.status,
        observacoes: form.observacoes || null
      }

      const response = await fetch('/api/professores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        router.push('/professores')
      } else {
        const error = await response.json()
        alert('Erro ao cadastrar professor: ' + (error.message || 'Erro desconhecido'))
      }
    } catch (error) {
      console.error('Erro:', error)
      alert('Erro ao cadastrar professor')
    } finally {
      setLoading(false)
    }
  }

  // Função para calcular tempo de casa
  const calcularTempoCasa = (dataIngresso: string) => {
    if (!dataIngresso) return ''
    
    const hoje = new Date()
    const ingresso = new Date(dataIngresso)
    const diffTime = Math.abs(hoje.getTime() - ingresso.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const anos = Math.floor(diffDays / 365)
    const meses = Math.floor((diffDays % 365) / 30)
    
    if (anos > 0) {
      return `${anos} ano${anos > 1 ? 's' : ''} e ${meses} mês${meses > 1 ? 'es' : ''}`
    } else {
      return `${meses} mês${meses > 1 ? 'es' : ''}`
    }
  }
  const toggleHorarioDisponivel = (dia: string, periodo: string) => {
    const horariosAtuais = form.diasHorariosDisponiveis[dia] || []
    const novoHorarios = horariosAtuais.includes(periodo)
      ? horariosAtuais.filter(h => h !== periodo)
      : [...horariosAtuais, periodo]
    
    setForm({
      ...form,
      diasHorariosDisponiveis: {
        ...form.diasHorariosDisponiveis,
        [dia]: novoHorarios
      }
    })
  }

  const selecionarTodos = () => {
    const novosHorarios: {[dia: string]: string[]} = {}
    diasSemana.forEach(dia => {
      novosHorarios[dia] = [...periodosEscola]
    })
    setForm({...form, diasHorariosDisponiveis: novosHorarios})
  }

  const limparTodos = () => {
    setForm({...form, diasHorariosDisponiveis: {}})
  }

  const selecionarManha = () => {
    const periodosManha = periodosEscola.slice(0, 6) // Primeiros 6 períodos
    const novosHorarios: {[dia: string]: string[]} = {}
    diasSemana.forEach(dia => {
      novosHorarios[dia] = periodosManha
    })
    setForm({...form, diasHorariosDisponiveis: novosHorarios})
  }

  const selecionarTarde = () => {
    const periodosTarde = periodosEscola.slice(6, 12) // Períodos da tarde
    const novosHorarios: {[dia: string]: string[]} = {}
    diasSemana.forEach(dia => {
      novosHorarios[dia] = periodosTarde
    })
    setForm({...form, diasHorariosDisponiveis: novosHorarios})
  }

  const cardClasses = "bg-white dark:bg-gray-900 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700"
  const cardHeaderClasses = "px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-t-lg"
  const cardContentClasses = "p-6 space-y-6"
  const labelClasses = "block mb-2 text-sm font-medium text-gray-900 dark:text-white"
  const inputClasses = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 transition-all duration-200"
  const selectClasses = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 appearance-none transition-all duration-200"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Novo Professor</h1>
          <p className="text-gray-600 dark:text-gray-400">Cadastre um novo professor no sistema</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Card 1: Informações Pessoais */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <User className="w-5 h-5" />
              Informações Pessoais
            </h3>
          </div>
          
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nomeCompleto" className={labelClasses}>Nome Completo *</label>
                <input 
                  id="nomeCompleto"
                  type="text"
                  value={form.nomeCompleto} 
                  onChange={(e) => setForm({...form, nomeCompleto: e.target.value})} 
                  className={inputClasses}
                  placeholder="Nome completo do professor" 
                  required
                />
              </div>
              
              <div>
                <label htmlFor="matricula" className={labelClasses}>Matrícula *</label>
                <input 
                  id="matricula"
                  type="text"
                  value={form.matricula} 
                  onChange={(e) => setForm({...form, matricula: e.target.value})} 
                  className={inputClasses}
                  placeholder="Número da matrícula do professor" 
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className={labelClasses}>E-mail *</label>
                <input 
                  id="email"
                  type="email"
                  value={form.email} 
                  onChange={(e) => setForm({...form, email: e.target.value})} 
                  className={inputClasses}
                  placeholder="email@exemplo.com" 
                  required
                />
              </div>
              
              <div>
                <label htmlFor="emailInstitucional" className={labelClasses}>E-mail Institucional</label>
                <input 
                  id="emailInstitucional"
                  type="email"
                  value={form.emailInstitucional} 
                  onChange={(e) => setForm({...form, emailInstitucional: e.target.value})} 
                  className={inputClasses}
                  placeholder="email@escola.edu.br"
                />
              </div>
              
              <div>
                <label htmlFor="cpf" className={labelClasses}>CPF</label>
                <input 
                  id="cpf"
                  type="text"
                  value={form.cpf} 
                  onChange={(e) => setForm({...form, cpf: e.target.value})} 
                  className={inputClasses}
                  placeholder="000.000.000-00"
                  maxLength={14}
                />
              </div>
              
              <div>
                <label htmlFor="dataNascimento" className={labelClasses}>Data de Nascimento</label>
                <input 
                  id="dataNascimento"
                  type="date"
                  value={form.dataNascimento} 
                  onChange={(e) => setForm({...form, dataNascimento: e.target.value})} 
                  className={inputClasses}
                />
              </div>
              
              <div>
                <label htmlFor="sexo" className={labelClasses}>Sexo</label>
                <div className="relative">
                  <select 
                    id="sexo"
                    value={form.sexo} 
                    onChange={(e) => setForm({...form, sexo: e.target.value})} 
                    className={selectClasses}
                  >
                    <option value="">-- Selecione --</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                    <option value="Outro">Outro</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Contato */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Contato
            </h3>
          </div>
          
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="telefone" className={labelClasses}>Telefone</label>
                <input 
                  id="telefone"
                  type="text"
                  value={form.telefone} 
                  onChange={(e) => setForm({...form, telefone: e.target.value})} 
                  className={inputClasses}
                  placeholder="(11) 99999-9999"
                  maxLength={15}
                />
              </div>
              
              <div>
                <label htmlFor="cep" className={labelClasses}>CEP</label>
                <input 
                  id="cep"
                  type="text"
                  value={form.cep} 
                  onChange={(e) => setForm({...form, cep: e.target.value})} 
                  className={inputClasses}
                  placeholder="00000-000"
                  maxLength={9}
                />
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="endereco" className={labelClasses}>Endereço</label>
                <input 
                  id="endereco"
                  type="text"
                  value={form.endereco} 
                  onChange={(e) => setForm({...form, endereco: e.target.value})} 
                  className={inputClasses}
                  placeholder="Rua, número, bairro, cidade"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Dados Acadêmicos */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Dados Acadêmicos
            </h3>
          </div>
          
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="formacao" className={labelClasses}>Formação</label>
                <input 
                  id="formacao"
                  type="text"
                  value={form.formacao} 
                  onChange={(e) => setForm({...form, formacao: e.target.value})} 
                  className={inputClasses}
                  placeholder="Licenciatura, Bacharelado, etc."
                />
              </div>
              
              <div>
                <label htmlFor="especializacao" className={labelClasses}>Especialização</label>
                <input 
                  id="especializacao"
                  type="text"
                  value={form.especializacao} 
                  onChange={(e) => setForm({...form, especializacao: e.target.value})} 
                  className={inputClasses}
                  placeholder="Matemática, Física, etc."
                />
              </div>
              
              <div>
                <label htmlFor="areasEnsino" className={labelClasses}>Áreas de Ensino</label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-32 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-gray-50 dark:bg-gray-700">
                  {(areas || []).map(area => (
                    <label key={area.id} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.areasEnsinoIds.includes(area.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setForm({...form, areasEnsinoIds: [...form.areasEnsinoIds, area.id]})
                          } else {
                            setForm({...form, areasEnsinoIds: form.areasEnsinoIds.filter(id => id !== area.id)})
                          }
                        }}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        {area.nome}
                      </span>
                    </label>
                  ))}
                  {(!areas || areas.length === 0) && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 col-span-full text-center py-2">
                      Nenhuma área disponível
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <label htmlFor="cargaHoraria" className={labelClasses}>Carga Horária Máxima Semanal</label>
                <input 
                  id="cargaHoraria"
                  type="number"
                  value={form.cargaHorariaMaximaSemana} 
                  onChange={(e) => setForm({...form, cargaHorariaMaximaSemana: Number(e.target.value)})} 
                  className={inputClasses}
                  placeholder="40"
                  min="1"
                  max="60"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className={labelClasses}>Disciplinas Habilitadas</label>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-gray-50 dark:bg-gray-700">
                  {(disciplinas || []).map(disciplina => (
                    <label key={disciplina.id} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.disciplinasHabilitadas.includes(disciplina.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setForm({...form, disciplinasHabilitadas: [...form.disciplinasHabilitadas, disciplina.id]})
                          } else {
                            setForm({...form, disciplinasHabilitadas: form.disciplinasHabilitadas.filter(d => d !== disciplina.id)})
                          }
                        }}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        {disciplina.nome}
                        {disciplina.areaEnsino && (
                          <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                            ({disciplina.areaEnsino.nome})
                          </span>
                        )}
                      </span>
                    </label>
                  ))}
                  {(!disciplinas || disciplinas.length === 0) && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 col-span-full text-center py-2">
                      Nenhuma disciplina disponível
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Disponibilidade / Restrições - NOVA IMPLEMENTAÇÃO COMPLETA */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Disponibilidade / Restrições
            </h3>
          </div>
          
          <div className={cardContentClasses}>
            <div className="space-y-8">
              
              {/* 1. Grade de Horários Disponíveis */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className={labelClasses}>Dias e Horários Disponíveis</label>
                  <div className="flex gap-2">
                    <button type="button" onClick={selecionarTodos} className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200">
                      Selecionar Tudo
                    </button>
                    <button type="button" onClick={selecionarManha} className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                      Manhã
                    </button>
                    <button type="button" onClick={selecionarTarde} className="px-3 py-1 text-xs bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200">
                      Tarde
                    </button>
                    <button type="button" onClick={limparTodos} className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200">
                      Limpar
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto border border-gray-300 dark:border-gray-600 rounded-lg">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                      <tr>
                        <th className="p-2 text-left font-medium text-gray-900 dark:text-gray-100">Horário</th>
                        {diasSemana.map(dia => (
                          <th key={dia} className="p-2 text-center font-medium text-gray-900 dark:text-gray-100">{dia}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {periodosEscola.map(periodo => (
                        <tr key={periodo} className="border-t border-gray-200 dark:border-gray-700">
                          <td className="p-2 font-medium text-gray-700 dark:text-gray-300">{periodo}</td>
                          {diasSemana.map(dia => {
                            const isSelected = (form.diasHorariosDisponiveis[dia] || []).includes(periodo)
                            return (
                              <td key={`${dia}-${periodo}`} className="p-1 text-center">
                                <button
                                  type="button"
                                  onClick={() => toggleHorarioDisponivel(dia, periodo)}
                                  className={`w-8 h-8 rounded border transition-colors ${
                                    isSelected 
                                      ? 'bg-green-500 border-green-600 text-white hover:bg-green-600' 
                                      : 'bg-gray-100 border-gray-300 dark:bg-gray-700 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
                                  }`}
                                  title={isSelected ? 'Disponível' : 'Indisponível'}
                                >
                                  {isSelected ? '✓' : ''}
                                </button>
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2. Limite de Aulas por Dia */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="limiteAulas" className={labelClasses}>Limite de Aulas por Dia</label>
                  <input 
                    id="limiteAulas"
                    type="number"
                    value={form.limiteAulasPorDia} 
                    onChange={(e) => setForm({...form, limiteAulasPorDia: Number(e.target.value)})} 
                    className={inputClasses}
                    min="0"
                    max="15"
                    placeholder="6"
                  />
                  <p className="text-xs text-gray-500 mt-1">0 = sem limite</p>
                </div>

                {/* 3. Prioridade de Alocação */}
                <div>
                  <label htmlFor="prioridade" className={labelClasses}>Prioridade de Alocação</label>
                  <select 
                    id="prioridade"
                    value={form.prioridadeAlocacao} 
                    onChange={(e) => setForm({...form, prioridadeAlocacao: Number(e.target.value)})} 
                    className={selectClasses}
                  >
                    <option value={1}>1 - Baixa</option>
                    <option value={2}>2 - Baixa-Média</option>
                    <option value={3}>3 - Média</option>
                    <option value={4}>4 - Média-Alta</option>
                    <option value={5}>5 - Alta</option>
                  </select>
                </div>
              </div>

              {/* 4. Dias de Folga */}
              <div>
                <label className={labelClasses}>Dias de Folga / Indisponibilidade</label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  {diasSemana.map(dia => (
                    <label key={dia} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.diasFolga.includes(dia)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setForm({...form, diasFolga: [...form.diasFolga, dia]})
                          } else {
                            setForm({...form, diasFolga: form.diasFolga.filter(d => d !== dia)})
                          }
                        }}
                        className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">{dia}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 5. Preferência de Salas */}
              <div>
                <label className={labelClasses}>Preferência de Salas</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-32 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-gray-50 dark:bg-gray-700">
                  {salasDisponiveis.map(sala => (
                    <label key={sala} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.preferenciaSalas.includes(sala)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setForm({...form, preferenciaSalas: [...form.preferenciaSalas, sala]})
                          } else {
                            setForm({...form, preferenciaSalas: form.preferenciaSalas.filter(s => s !== sala)})
                          }
                        }}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">{sala}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 6. Restrições Especiais */}
              <div>
                <label className={labelClasses}>Restrições Especiais</label>
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.restricoesEspeciais.naoDiasConsecutivos}
                        onChange={(e) => setForm({
                          ...form, 
                          restricoesEspeciais: {...form.restricoesEspeciais, naoDiasConsecutivos: e.target.checked}
                        })}
                        className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 dark:focus:ring-orange-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">Não dias consecutivos</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.restricoesEspeciais.naoPrimeiraAula}
                        onChange={(e) => setForm({
                          ...form, 
                          restricoesEspeciais: {...form.restricoesEspeciais, naoPrimeiraAula: e.target.checked}
                        })}
                        className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 dark:focus:ring-orange-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">Não primeira aula</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={form.restricoesEspeciais.naoUltimaAula}
                        onChange={(e) => setForm({
                          ...form, 
                          restricoesEspeciais: {...form.restricoesEspeciais, naoUltimaAula: e.target.checked}
                        })}
                        className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 dark:focus:ring-orange-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">Não última aula</span>
                    </label>
                  </div>
                  
                  <div>
                    <label htmlFor="observacoesRestricoes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Observações sobre Restrições
                    </label>
                    <textarea 
                      id="observacoesRestricoes"
                      value={form.restricoesEspeciais.observacoes} 
                      onChange={(e) => setForm({
                        ...form, 
                        restricoesEspeciais: {...form.restricoesEspeciais, observacoes: e.target.value}
                      })} 
                      className={inputClasses}
                      placeholder="Ex.: Só posso dar aula de matemática no laboratório A"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 5: Dados Administrativos */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <Building className="w-5 h-5" />
              Dados Administrativos
            </h3>
          </div>
          
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="dataIngressoEscola" className={labelClasses}>Data de Ingresso na Escola</label>
                <input 
                  id="dataIngressoEscola"
                  type="date"
                  value={form.dataIngressoEscola} 
                  onChange={(e) => setForm({...form, dataIngressoEscola: e.target.value})} 
                  className={inputClasses}
                />
              </div>
              
              <div>
                <label htmlFor="tempoCasa" className={labelClasses}>Tempo de Casa</label>
                <input 
                  id="tempoCasa"
                  type="text"
                  value={calcularTempoCasa(form.dataIngressoEscola)}
                  className={`${inputClasses} bg-gray-100 dark:bg-gray-600 cursor-not-allowed`}
                  placeholder="Calculado automaticamente"
                  readOnly
                />
                <p className="text-xs text-gray-500 mt-1">Calculado automaticamente baseado na data de ingresso</p>
              </div>
              
              <div>
                <label htmlFor="status" className={labelClasses}>Status</label>
                <div className="relative">
                  <select 
                    id="status"
                    value={form.status} 
                    onChange={(e) => setForm({...form, status: e.target.value})} 
                    className={selectClasses}
                  >
                    <option value="ativo">Ativo</option>
                    <option value="inativo">Inativo</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="observacoes" className={labelClasses}>Observações</label>
                <textarea 
                  id="observacoes"
                  value={form.observacoes} 
                  onChange={(e) => setForm({...form, observacoes: e.target.value})} 
                  className={inputClasses}
                  placeholder="Notas internas e observações sobre o professor"
                  rows={4}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex justify-end gap-4 pt-6">
          <button 
            type="button" 
            onClick={() => router.push('/professores')}
            className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg border border-gray-200 text-sm font-medium px-6 py-2.5 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-600 inline-flex items-center gap-2 transition-all duration-200"
          >
            <X className="w-4 h-4" />
            Cancelar
          </button>
          
          <button 
            type="submit"
            disabled={loading}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-6 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 inline-flex items-center gap-2 transition-all duration-200 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Salvando...' : 'Salvar Professor'}
          </button>
        </div>
      </form>
    </div>
  )
}