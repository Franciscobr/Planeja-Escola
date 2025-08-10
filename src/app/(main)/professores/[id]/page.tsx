'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { fetchProfessor, updateProfessor, fetchAreas } from '@/lib/api/professores'
import { Edit, Save, X } from 'lucide-react'

export default async function EditProfessor({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  const router = useRouter();

  // Constantes de estilo para manter consistência
  const cardClasses = "bg-white dark:bg-gray-900 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700";
  const cardHeaderClasses = "px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-t-lg";
  const cardContentClasses = "p-6 space-y-6";
  const labelClasses = "block mb-2 text-sm font-medium text-gray-900 dark:text-white";
  const inputClasses = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 transition-all duration-200";
  const selectClasses = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 appearance-none transition-all duration-200";
  const [form, setForm] = useState<any>(null)
  const [areas, setAreas] = useState<any[]>([])

  useEffect(()=>{
    if(!id) return
    fetchProfessor(Number(id)).then(r=>setForm(r))
    fetchAreas().then(r=>setAreas(r||[]))
  },[id])

  async function submit(e:any){
    e.preventDefault()
    await updateProfessor(Number(id), form)
    router.push('/professores')
  }

  if (!form) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Editando Professor</h1>
            <p className="text-gray-600 dark:text-gray-400">Carregando dados...</p>
          </div>
        </div>
        
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <div className="animate-pulse h-6 bg-gray-300 dark:bg-gray-600 rounded w-48"></div>
          </div>
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
                  <div className="animate-pulse h-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Editando Professor</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Atualize as informações do professor {form.nomeCompleto}
          </p>
        </div>
      </div>
      
      <div className={cardClasses}>
        <div className={cardHeaderClasses}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Edit className="w-5 h-5" />
            Dados do Professor
          </h3>
        </div>
        
        <form onSubmit={submit} className={cardContentClasses}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nome" className={labelClasses}>Nome</label>
              <input 
                id="nome"
                type="text"
                value={form.nomeCompleto || ''} 
                onChange={e=>setForm({...form, nomeCompleto:e.target.value})} 
                className={inputClasses}
                placeholder="Nome completo" 
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className={labelClasses}>E-mail</label>
              <input 
                id="email"
                type="email"
                value={form.email || ''} 
                onChange={e=>setForm({...form, email:e.target.value})} 
                className={inputClasses}
                placeholder="email@exemplo.com" 
                required
              />
            </div>
            
            <div>
              <label htmlFor="areaEnsino" className={labelClasses}>Área de Ensino</label>
              <div className="relative">
                <select 
                  id="areaEnsino"
                  value={form.areaEnsinoId || ''} 
                  onChange={e=>setForm({...form, areaEnsinoId: Number(e.target.value)})} 
                  className={selectClasses}
                >
                  <option value="">-- Selecione uma área --</option>
                  {areas.map(a=>(<option key={a.id} value={a.id}>{a.nome}</option>))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="jornadaSemanal" className={labelClasses}>Jornada Semanal (horas)</label>
              <input 
                id="jornadaSemanal"
                type="number" 
                value={form.jornadaSemanal || ''} 
                onChange={e=>setForm({...form, jornadaSemanal: Number(e.target.value)})} 
                className={inputClasses}
                placeholder="40"
                min="1"
                max="60"
              />
            </div>
            
            <div>
              <label htmlFor="tempoEscolaMeses" className={labelClasses}>Tempo na Escola (meses)</label>
              <input 
                id="tempoEscolaMeses"
                type="number" 
                value={form.tempoEscolaMeses || ''} 
                onChange={e=>setForm({...form, tempoEscolaMeses: Number(e.target.value)})} 
                className={inputClasses}
                placeholder="12"
                min="0"
              />
            </div>
          </div>
          
          <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-gray-700 mt-6">
            <button 
              type="submit" 
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-6 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 inline-flex items-center gap-2 transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              Salvar Alterações
            </button>
            <button 
              type="button" 
              onClick={() => router.push('/professores')}
              className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg border border-gray-200 text-sm font-medium px-6 py-2.5 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-600 inline-flex items-center gap-2 transition-all duration-200"
            >
              <X className="w-4 h-4" />
              Cancelar
            </button>
          </div>
          </form>
        </div>
    </div>
  )
}