'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Plus, Clock, Tag, Trash2, GraduationCap } from 'lucide-react'
import { api } from '../../../lib/api/client'

export default function DisciplinasPage() {
  const [list, setList] = useState<any[]>([])
  const [areas, setAreas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<any>({ 
    nome: '', 
    tipo: 'DISCIPLINAR', 
    cargaHoraria: 2, 
    areaEnsinoId: '' 
  })

  const load = async () => {
    setLoading(true)
    try {
      const [d, a] = await Promise.all([
        api.get('/disciplinas'), 
        api.get('/areas')
      ])
      setList(d.data.data || [])
      setAreas(a.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault()
    try {
      await api.post('/disciplinas', { 
        ...form, 
        cargaHoraria: Number(form.cargaHoraria), 
        areaEnsinoId: Number(form.areaEnsinoId) 
      })
      setForm({ nome: '', tipo: 'DISCIPLINAR', cargaHoraria: 2, areaEnsinoId: '' })
      setShowForm(false)
      load()
      alert('Disciplina criada com sucesso!')
    } catch (error) {
      console.error('Erro ao criar disciplina:', error)
      alert('Erro ao criar disciplina')
    }
  }

  const remove = async (id: number) => { 
    if (!confirm('Deseja realmente excluir esta disciplina?')) return
    try {
      await api.delete(`/disciplinas/${id}`)
      load()
    } catch (error) {
      console.error('Erro ao excluir disciplina:', error)
      alert('Erro ao excluir disciplina')
    }
  }

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case 'DISCIPLINAR': return 'Disciplinar'
      case 'INTERDISCIPLINAR': return 'Interdisciplinar'
      default: return tipo
    }
  }

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'DISCIPLINAR': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
      case 'INTERDISCIPLINAR': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400'
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const stats = {
    total: list.length,
    disciplinares: list.filter(d => d.tipo === 'DISCIPLINAR').length,
    interdisciplinares: list.filter(d => d.tipo === 'INTERDISCIPLINAR').length,
    cargaTotal: list.reduce((sum, d) => sum + (d.cargaHoraria || 0), 0)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Disciplinas</h1>
          <p className="text-gray-600 dark:text-gray-400">Gerencie as disciplinas do currículo escolar</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-[#2573EE] dark:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Nova Disciplina</span>
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total de Disciplinas</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
            </div>
            <BookOpen className="h-8 w-8 text-[#2573EE] dark:text-blue-400" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Disciplinares</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.disciplinares}</p>
            </div>
            <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Interdisciplinares</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.interdisciplinares}</p>
            </div>
            <Tag className="h-8 w-8 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Carga Horária Total</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.cargaTotal}h</p>
            </div>
            <Clock className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
        </div>
      </div>

      {/* Lista de Disciplinas */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Lista de Disciplinas</h3>
        </div>
        
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">Carregando disciplinas...</div>
        ) : list.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
            <p>Nenhuma disciplina cadastrada</p>
            <p className="text-sm">Adicione disciplinas para começar</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Disciplina
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Carga Horária
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Área de Ensino
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {list.map((disciplina: any) => (
                  <tr key={disciplina.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-[#2573EE] dark:bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                          <BookOpen className="h-5 w-5" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{disciplina.nome}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getTipoColor(disciplina.tipo)}`}>
                        {getTipoLabel(disciplina.tipo)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="h-4 w-4 mr-2" />
                        {disciplina.cargaHoraria}h/semana
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {disciplina.areaEnsino?.nome || 'Não informado'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        onClick={() => remove(disciplina.id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center space-x-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>Excluir</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Nova Disciplina */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Nova Disciplina</h3>
            
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Nome da Disciplina
                </label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="Ex: Matemática"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Tipo
                </label>
                <div className="relative">
                  <select
                    value={form.tipo}
                    onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                    className="w-full py-3 pl-4 pr-12 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
                  >
                    <option value="DISCIPLINAR">Disciplinar</option>
                    <option value="INTERDISCIPLINAR">Interdisciplinar</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-3">▼</div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Carga Horária (horas/semana)
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={form.cargaHoraria}
                  onChange={(e) => setForm({ ...form, cargaHoraria: e.target.value })}
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Área de Ensino
                </label>
                <div className="relative">
                  <select
                    value={form.areaEnsinoId}
                    onChange={(e) => setForm({ ...form, areaEnsinoId: e.target.value })}
                    className="w-full py-3 pl-4 pr-12 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 appearance-none"
                    required
                  >
                    <option value="">Selecione uma área</option>
                    {areas.map((area: any) => (
                      <option key={area.id} value={area.id}>{area.nome}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-3">▼</div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-600 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2573EE] text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Criar Disciplina
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
