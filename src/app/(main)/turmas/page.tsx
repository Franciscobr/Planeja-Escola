'use client'

import { useEffect, useState } from 'react'
import { api } from '../../../lib/api/client'
import { Plus, Edit, Trash2, Users } from 'lucide-react'

export default function TurmasPage() {
  const [list, setList] = useState<any[]>([])
  const [form, setForm] = useState({ nome: '', ano: 2025, turno: 'MANHA', capacidade: 30 })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  const turnos = [
    { value: 'MANHA', label: 'Manhã' },
    { value: 'TARDE', label: 'Tarde' },
    { value: 'NOITE', label: 'Noite' },
    { value: 'INTEGRAL', label: 'Integral' }
  ]

  const load = async () => {
    setLoading(true)
    try {
      const response = await api.get('/turmas')
      setList(response.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar turmas:', error)
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault()
    try {
      const data = {
        ...form,
        ano: Number(form.ano),
        capacidade: Number(form.capacidade)
      }
      
      if (editingId) {
        await api.put('/turmas', { id: editingId, ...data })
      } else {
        await api.post('/turmas', data)
      }
      setForm({ nome: '', ano: 2025, turno: 'MANHA', capacidade: 30 })
      setEditingId(null)
      load()
    } catch (error) {
      console.error('Erro ao salvar turma:', error)
    }
  }

  const remove = async (id: number) => {
    if (!confirm('Excluir turma?')) return
    try {
      await api.delete('/turmas', { data: { id } })
      load()
    } catch (error) {
      console.error('Erro ao excluir turma:', error)
    }
  }

  const edit = (turma: any) => {
    setForm({
      nome: turma.nome,
      ano: turma.ano,
      turno: turma.turno,
      capacidade: turma.capacidade || 30
    })
    setEditingId(turma.id)
  }

  const cancelEdit = () => {
    setForm({ nome: '', ano: 2025, turno: 'MANHA', capacidade: 30 })
    setEditingId(null)
  }

  const getTurnoLabel = (turno: string) => {
    return turnos.find(t => t.value === turno)?.label || turno
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Turmas</h1>
          <p className="text-gray-600 dark:text-gray-400">Gerencie as turmas da escola</p>
        </div>
      </div>

      {/* Formulário */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          {editingId ? 'Editar Turma' : 'Nova Turma'}
        </h2>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Nome da Turma
            </label>
            <input
              type="text"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex: 6A, 7B, 1ºEM..."
              className="w-full p-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] dark:focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Ano Letivo
            </label>
            <input
              type="number"
              value={form.ano}
              onChange={(e) => setForm({ ...form, ano: Number(e.target.value) })}
              min="2020"
              max="2030"
              className="w-full p-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] dark:focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Turno
            </label>
            <div className="relative">
              <select
                value={form.turno}
                onChange={(e) => setForm({ ...form, turno: e.target.value })}
                className="w-full py-3 pl-4 pr-12 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] dark:focus:ring-blue-400 appearance-none"
                required
              >
                {turnos.map(turno => (
                  <option key={turno.value} value={turno.value}>
                    {turno.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-blue-500 text-sm pr-3">▼</div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Capacidade
            </label>
            <input
              type="number"
              value={form.capacidade}
              onChange={(e) => setForm({ ...form, capacidade: Number(e.target.value) })}
              min="1"
              max="50"
              className="w-full p-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] dark:focus:ring-blue-400"
            />
          </div>
          <div className="md:col-span-4 flex gap-2">
            <button
              type="submit"
              className="bg-[#2573EE] dark:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>{editingId ? 'Atualizar' : 'Criar'}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-500 dark:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Lista de Turmas */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Turmas Cadastradas</h3>
        </div>
        
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">Carregando...</div>
        ) : list.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            Nenhuma turma cadastrada ainda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Turma
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Ano Letivo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Turno
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Capacidade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {list.map((turma) => (
                  <tr key={turma.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-[#2573EE] dark:bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                          <Users className="h-4 w-4 text-white" />
                        </div>
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {turma.nome}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      {turma.ano}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
                        {getTurnoLabel(turma.turno)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      {turma.capacidade} estudantes
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => edit(turma)}
                          className="p-2 text-gray-500 dark:text-gray-400 hover:text-[#2573EE] dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-600 rounded-lg transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => remove(turma.id)}
                          className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
