'use client'

import { useEffect, useState } from 'react'
import { api } from '../../../lib/api/client'
import { Calendar, Clock, Users, BookOpen, Zap } from 'lucide-react'

export default function HorariosPage() {
  const [turmas, setTurmas] = useState<any[]>([])
  const [selectedTurma, setSelectedTurma] = useState<number | null>(null)
  const [horarios, setHorarios] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)

  const diasSemana = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA']
  const diasSemanaLabels = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta']
  const slots = ['1ª Aula', '2ª Aula', '3ª Aula', 'Intervalo', '4ª Aula', '5ª Aula']

  useEffect(() => {
    loadTurmas()
  }, [])

  const loadTurmas = async () => {
    try {
      const response = await api.get('/turmas')
      setTurmas(response.data.data || [])
      if (response.data.data?.length > 0) {
        setSelectedTurma(response.data.data[0].id)
      }
    } catch (error) {
      console.error('Erro ao carregar turmas:', error)
    }
  }

  const loadHorarios = async (turmaId: number) => {
    if (!turmaId) return
    setLoading(true)
    try {
      const response = await api.get(`/horarios?turmaId=${turmaId}`)
      setHorarios(response.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar horários:', error)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (selectedTurma) {
      loadHorarios(selectedTurma)
    }
  }, [selectedTurma])

  const generateSchedule = async () => {
    if (!selectedTurma) return
    setGenerating(true)
    try {
      await api.post('/schedule/generate', {
        turmaIds: [selectedTurma],
        force: true
      })
      loadHorarios(selectedTurma)
      alert('Grade gerada com sucesso!')
    } catch (error) {
      console.error('Erro ao gerar grade:', error)
      alert('Erro ao gerar grade horária')
    }
    setGenerating(false)
  }

  const getHorarioByDiaSlot = (dia: string, slotIndex: number) => {
    return horarios.find(h => h.diaSemana === dia && h.slotIndex === slotIndex)
  }

  const getDiaIndex = (dia: string) => {
    return diasSemana.indexOf(dia)
  }

  const selectedTurmaData = turmas.find(t => t.id === selectedTurma)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Grade de Horários</h1>
          <p className="text-gray-600 dark:text-gray-400">Visualize e gerencie os horários das turmas</p>
        </div>
        <button
          onClick={generateSchedule}
          disabled={!selectedTurma || generating}
          className="bg-[#2573EE] dark:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
        >
          <Zap className="h-4 w-4" />
          <span>{generating ? 'Gerando...' : 'Gerar Grade'}</span>
        </button>
      </div>

      {/* Seletor de Turma */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-[#2573EE] dark:text-blue-400" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Selecionar Turma:</label>
          </div>
          <div className="relative flex-1 max-w-xs">
            <select
              value={selectedTurma || ''}
              onChange={(e) => setSelectedTurma(Number(e.target.value))}
              className="w-full py-3 pl-4 pr-12 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] dark:focus:ring-blue-400 cursor-pointer appearance-none"
            >
              <option value="">Selecione uma turma</option>
              {turmas.map(turma => (
                <option key={turma.id} value={turma.id}>
                  {turma.nome} - {turma.turno}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-3">▼</div>
          </div>
          {selectedTurmaData && (
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <span>Ano: {selectedTurmaData.ano}</span>
              <span>Turno: {selectedTurmaData.turno}</span>
              <span>Capacidade: {selectedTurmaData.capacidade}</span>
            </div>
          )}
        </div>
      </div>

      {/* Grade de Horários */}
      {selectedTurma && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-[#2573EE] dark:text-blue-400" />
              <span>Grade da Turma {selectedTurmaData?.nome}</span>
            </h3>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {horarios.length} aulas programadas
            </div>
          </div>
          
          {loading ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">Carregando horários...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider min-w-[100px]">
                      Horário
                    </th>
                    {diasSemanaLabels.map((dia, index) => (
                      <th key={index} className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider min-w-[150px]">
                        {dia}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {slots.map((slot, slotIndex) => (
                    <tr key={slotIndex} className={slotIndex === 3 ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}>
                      <td className="px-4 py-6 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                          <span>{slot}</span>
                        </div>
                      </td>
                      {diasSemana.map((dia, diaIndex) => {
                        if (slotIndex === 3) { // Intervalo
                          return (
                            <td key={diaIndex} className="px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400 bg-yellow-100 dark:bg-yellow-900/30">
                              Intervalo
                            </td>
                          )
                        }
                        
                        const adjustedSlotIndex = slotIndex > 3 ? slotIndex - 1 : slotIndex
                        const horario = getHorarioByDiaSlot(dia, adjustedSlotIndex)
                        
                        return (
                          <td key={diaIndex} className="px-4 py-6 text-center">
                            {horario ? (
                              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-3">
                                <div className="flex items-center justify-center space-x-1 mb-1">
                                  <BookOpen className="h-3 w-3 text-[#2573EE] dark:text-blue-400" />
                                  <span className="text-xs font-medium text-[#2573EE] dark:text-blue-400">
                                    {horario.disciplina?.nome}
                                  </span>
                                </div>
                                {horario.professor && (
                                  <div className="text-xs text-gray-600 dark:text-gray-300">
                                    {horario.professor.nome}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="h-16 border-2 border-dashed border-gray-200 dark:border-gray-600 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs">
                                Vago
                              </div>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Legenda */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Legenda</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded"></div>
            <span className="text-gray-700 dark:text-gray-300">Aula programada</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded"></div>
            <span className="text-gray-700 dark:text-gray-300">Intervalo</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-dashed border-gray-200 dark:border-gray-600 rounded"></div>
            <span className="text-gray-700 dark:text-gray-300">Horário vago</span>
          </div>
        </div>
      </div>
    </div>
  )
}
