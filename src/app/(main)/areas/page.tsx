'use client'

import { useEffect, useState } from 'react'
import { api } from '../../../lib/api/client'
import { Plus, Edit, Trash2 } from 'lucide-react'

export default function AreasPage() {
  const [list, setList] = useState<any[]>([])
  const [form, setForm] = useState({ nome: '', cor: '#2573EE' })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const response = await api.get('/areas')
      setList(response.data.data || [])
    } catch (error) {
      console.error('Erro ao carregar áreas:', error)
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault()
    try {
      if (editingId) {
        await api.put('/areas', { id: editingId, ...form })
      } else {
        await api.post('/areas', form)
      }
      setForm({ nome: '', cor: '#2573EE' })
      setEditingId(null)
      load()
    } catch (error) {
      console.error('Erro ao salvar área:', error)
    }
  }

  const remove = async (id: number) => {
    if (!confirm('Excluir área de ensino?')) return
    try {
      await api.delete('/areas', { data: { id } })
      load()
    } catch (error) {
      console.error('Erro ao excluir área:', error)
    }
  }

  const edit = (area: any) => {
    setForm({ nome: area.nome, cor: area.cor || '#2573EE' })
    setEditingId(area.id)
  }

  const cancelEdit = () => {
    setForm({ nome: '', cor: '#2573EE' })
    setEditingId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Áreas de Ensino</h1>
          <p className="text-gray-600 dark:text-gray-400">Gerencie as áreas de conhecimento da escola</p>
        </div>
      </div>

      {/* Formulário */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          {editingId ? 'Editar Área' : 'Nova Área de Ensino'}
        </h2>
        <form onSubmit={submit} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Nome da Área
            </label>
            <input
              type="text"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex: Matemática, Português, História..."
              className="w-full p-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] dark:focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Cor
            </label>
            <input
              type="color"
              value={form.cor}
              onChange={(e) => setForm({ ...form, cor: e.target.value })}
              className="w-16 h-11 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer"
            />
          </div>
          <div className="flex gap-2">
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

      {/* Lista de Áreas */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Áreas Cadastradas</h3>
        </div>
        
        {loading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">Carregando...</div>
        ) : list.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            Nenhuma área cadastrada ainda.
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {list.map((area) => (
              <div key={area.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700">
                <div className="flex items-center space-x-4">
                  <div
                    className="w-4 h-4 rounded-full border border-gray-200 dark:border-gray-600"
                    style={{ backgroundColor: area.cor }}
                  ></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">{area.nome}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {area._count?.professores || 0} professores • {area._count?.disciplinas || 0} disciplinas
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => edit(area)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-[#2573EE] dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(area.id)}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
