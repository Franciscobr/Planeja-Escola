'use client'

import { useEffect, useState } from 'react'
import { api } from '../../../lib/api/client'
import { Calendar, Clock, Users, BookOpen, Target, TrendingUp, CheckCircle, AlertCircle, Plus, Filter } from 'lucide-react'

export default function PlanejamentoPage() {
  const [anoLetivo, setAnoLetivo] = useState(new Date().getFullYear())
  const [periodo, setPeriodo] = useState('1')
  const [planejamentos, setPlanejamentos] = useState<any[]>([])
  const [areas, setAreas] = useState<any[]>([])
  const [disciplinas, setDisciplinas] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [selectedArea, setSelectedArea] = useState<number | null>(null)

  const [formData, setFormData] = useState({
    titulo: '',
    disciplinaId: '',
    areaId: '',
    periodo: '1',
    anoLetivo: new Date().getFullYear(),
    objetivos: '',
    conteudos: '',
    metodologia: '',
    avaliacao: '',
    recursos: '',
    cronograma: ''
  })

  const periodos = [
    { value: '1', label: '1º Bimestre' },
    { value: '2', label: '2º Bimestre' },
    { value: '3', label: '3º Bimestre' },
    { value: '4', label: '4º Bimestre' }
  ]

  useEffect(() => {
    loadData()
  }, [anoLetivo, periodo, selectedArea])

  const loadData = async () => {
    setLoading(true)
    try {
      await Promise.all([
        loadPlanejamentos(),
        loadAreas(),
        loadDisciplinas()
      ])
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    }
    setLoading(false)
  }

  const loadPlanejamentos = async () => {
    try {
      const params = new URLSearchParams({
        anoLetivo: anoLetivo.toString(),
        periodo: periodo,
        ...(selectedArea && { areaId: selectedArea.toString() })
      })
      const response = await api.get(`/planejamentos?${params}`)
      setPlanejamentos(response.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar planejamentos:', error)
    }
  }

  const loadAreas = async () => {
    try {
      const response = await api.get('/areas')
      setAreas(response.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar áreas:', error)
    }
  }

  const loadDisciplinas = async () => {
    try {
      const response = await api.get('/disciplinas')
      setDisciplinas(response.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar disciplinas:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (formData.titulo && formData.disciplinaId) {
        await api.post('/planejamentos', formData)
        setShowForm(false)
        setFormData({
          titulo: '',
          disciplinaId: '',
          areaId: '',
          periodo: '1',
          anoLetivo: new Date().getFullYear(),
          objetivos: '',
          conteudos: '',
          metodologia: '',
          avaliacao: '',
          recursos: '',
          cronograma: ''
        })
        loadPlanejamentos()
        alert('Planejamento criado com sucesso!')
      }
    } catch (error) {
      console.error('Erro ao criar planejamento:', error)
      alert('Erro ao criar planejamento')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETO': return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400'
      case 'EM_ANDAMENTO': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'PENDENTE': return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400'
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETO': return <CheckCircle className="h-4 w-4" />
      case 'EM_ANDAMENTO': return <Clock className="h-4 w-4" />
      case 'PENDENTE': return <AlertCircle className="h-4 w-4" />
      default: return <Target className="h-4 w-4" />
    }
  }

  const stats = {
    total: planejamentos.length,
    completos: planejamentos.filter(p => p.status === 'COMPLETO').length,
    emAndamento: planejamentos.filter(p => p.status === 'EM_ANDAMENTO').length,
    pendentes: planejamentos.filter(p => p.status === 'PENDENTE').length
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Planejamento Pedagógico</h1>
          <p className="text-gray-600 dark:text-gray-400">Gerencie o planejamento curricular das disciplinas</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-[#2573EE] text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Novo Planejamento</span>
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total de Planejamentos</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
            </div>
            <Target className="h-8 w-8 text-[#2573EE]" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completos</p>
              <p className="text-2xl font-bold text-green-600">{stats.completos}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Em Andamento</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.emAndamento}</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pendentes</p>
              <p className="text-2xl font-bold text-red-600">{stats.pendentes}</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-[#2573EE]" />
          <div className="relative">
            <select
              value={anoLetivo}
              onChange={(e) => setAnoLetivo(Number(e.target.value))}
              className="py-2 pl-3 pr-10 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] cursor-pointer bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-2">▼</div>
          </div>
          
          <div className="relative">
            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              className="py-2 pl-3 pr-10 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] cursor-pointer bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
            >
              {periodos.map(p => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-2">▼</div>
          </div>
          
          <div className="relative">
            <select
              value={selectedArea || ''}
              onChange={(e) => setSelectedArea(e.target.value ? Number(e.target.value) : null)}
              className="py-2 pl-3 pr-10 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] cursor-pointer bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
            >
              <option value="">Todas as Áreas</option>
              {areas.map(area => (
                <option key={area.id} value={area.id}>{area.nome}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-2">▼</div>
          </div>
        </div>
      </div>

      {/* Lista de Planejamentos */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Planejamentos do {periodos.find(p => p.value === periodo)?.label}</h3>
        </div>
        
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">Carregando planejamentos...</div>
        ) : planejamentos.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            <Target className="h-12 w-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
            <p>Nenhum planejamento encontrado</p>
            <p className="text-sm">Crie seu primeiro planejamento para começar</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {planejamentos.map(planejamento => (
              <div key={planejamento.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">{planejamento.titulo}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(planejamento.status)}`}>
                        {getStatusIcon(planejamento.status)}
                        <span>{planejamento.status?.replace('_', ' ')}</span>
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <span className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{planejamento.disciplina?.nome}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{planejamento.anoLetivo} - {periodos.find(p => p.value === planejamento.periodo)?.label}</span>
                      </span>
                    </div>
                    
                    {planejamento.objetivos && (
                      <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                        <strong>Objetivos:</strong> {planejamento.objetivos}
                      </p>
                    )}
                  </div>
                  
                  <div className="ml-6 text-right">
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Criado em {new Date(planejamento.createdAt).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Novo Planejamento */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Novo Planejamento</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Título do Planejamento
                  </label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Disciplina
                  </label>
                  <div className="relative">
                    <select
                      value={formData.disciplinaId}
                      onChange={(e) => setFormData({ ...formData, disciplinaId: e.target.value })}
                      className="w-full py-3 pl-4 pr-12 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
                      required
                    >
                      <option value="">Selecione uma disciplina</option>
                      {disciplinas.map(disciplina => (
                        <option key={disciplina.id} value={disciplina.id}>
                          {disciplina.nome}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-3">▼</div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Período
                  </label>
                  <div className="relative">
                    <select
                      value={formData.periodo}
                      onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
                      className="w-full py-3 pl-4 pr-12 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
                      required
                    >
                      {periodos.map(p => (
                        <option key={p.value} value={p.value}>{p.label}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-3">▼</div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Ano Letivo
                  </label>
                  <input
                    type="number"
                    value={formData.anoLetivo}
                    onChange={(e) => setFormData({ ...formData, anoLetivo: Number(e.target.value) })}
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Objetivos
                </label>
                <textarea
                  value={formData.objetivos}
                  onChange={(e) => setFormData({ ...formData, objetivos: e.target.value })}
                  rows={3}
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="Descreva os objetivos de aprendizagem..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Conteúdos
                </label>
                <textarea
                  value={formData.conteudos}
                  onChange={(e) => setFormData({ ...formData, conteudos: e.target.value })}
                  rows={3}
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="Liste os conteúdos a serem trabalhados..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Metodologia
                </label>
                <textarea
                  value={formData.metodologia}
                  onChange={(e) => setFormData({ ...formData, metodologia: e.target.value })}
                  rows={3}
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="Descreva as metodologias de ensino..."
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-600 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2573EE] text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Criar Planejamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
