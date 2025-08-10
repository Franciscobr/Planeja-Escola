'use client'
import { useState, useEffect } from 'react'
import { createProfessor, fetchAreas } from '@/lib/api/professores'
import { useRouter } from 'next/navigation'
import { 
  User, 
  Phone, 
  GraduationCap, 
  Calendar, 
  Building, 
  Save, 
  X 
} from 'lucide-react'

export default function NovoProfessor() {
  const router = useRouter()
  const [areas, setAreas] = useState<any[]>([])
  const [form, setForm] = useState({
    // Informações Pessoais
    nomeCompleto: '',
    cpf: '',
    dataNascimento: '',
    sexo: '',
    
    // Contato
    email: '',
    telefone: '',
    endereco: '',
    cep: '',
    
    // Dados Acadêmicos
    formacao: '',
    especializacao: '',
    cargaHorariaMaximaSemana: 40,
    areaEnsinoId: '',
    
    // Disponibilidade
    turnosDisponiveis: [] as string[],
    diasDisponiveis: [] as string[],
    preferenciaSalas: '',
    
    // Dados Administrativos
    dataAdmissao: '',
    status: 'ATIVO',
    senha: '',
    observacoes: ''
  })

  useEffect(() => {
    fetchAreas().then(r => setAreas(r || []))
  }, [])

  async function submit(e: any) {
    e.preventDefault()
    try {
      await createProfessor(form)
      router.push('/professores')
    } catch (error) {
      console.error('Erro ao cadastrar professor:', error)
    }
  }

  const turnos = ['MANHA', 'TARDE', 'NOITE', 'INTEGRAL']
  const diasSemana = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA']

  // Classes CSS reutilizáveis baseadas no Flowbite
  const inputClasses = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
  const selectClasses = "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 appearance-none cursor-pointer"
  const labelClasses = "block mb-2 text-sm font-medium text-gray-900 dark:text-white"
  const cardClasses = "bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
  const cardHeaderClasses = "px-6 py-4 border-b border-gray-100 dark:border-gray-700"
  const cardContentClasses = "p-6"
  const sectionTitleClasses = "text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2"
  const checkboxClasses = "w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Novo Professor</h1>
        <p className="text-gray-600 dark:text-gray-400">Cadastre um novo professor no sistema</p>
      </div>
      
      <form onSubmit={submit} className="space-y-6">
        
        {/* Card 1: Informações Pessoais */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className={sectionTitleClasses}>
              <User className="w-5 h-5 text-blue-600" />
              Informações Pessoais
            </h3>
          </div>
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nomeCompleto" className={labelClasses}>Nome Completo *</label>
                <input 
                  type="text"
                  id="nomeCompleto"
                  value={form.nomeCompleto} 
                  onChange={e => setForm({...form, nomeCompleto: e.target.value})} 
                  className={inputClasses}
                  placeholder="Digite o nome completo"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="cpf" className={labelClasses}>CPF *</label>
                <input 
                  type="text"
                  id="cpf"
                  value={form.cpf} 
                  onChange={e => setForm({...form, cpf: e.target.value})} 
                  className={inputClasses}
                  placeholder="000.000.000-00"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="dataNascimento" className={labelClasses}>Data de Nascimento</label>
                <input 
                  type="date"
                  id="dataNascimento"
                  value={form.dataNascimento} 
                  onChange={e => setForm({...form, dataNascimento: e.target.value})} 
                  className={inputClasses}
                />
              </div>
              
              <div>
                <label htmlFor="sexo" className={labelClasses}>Sexo</label>
                <div className="relative">
                  <select 
                    id="sexo"
                    value={form.sexo} 
                    onChange={e => setForm({...form, sexo: e.target.value})} 
                    className={selectClasses}
                  >
                    <option value="">Selecione</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                    <option value="OUTRO">Outro</option>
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

        {/* Card 2: Informações de Contato */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className={sectionTitleClasses}>
              <Phone className="w-5 h-5 text-green-600" />
              Informações de Contato
            </h3>
          </div>
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className={labelClasses}>E-mail *</label>
                <input 
                  type="email"
                  id="email"
                  value={form.email} 
                  onChange={e => setForm({...form, email: e.target.value})} 
                  className={inputClasses}
                  placeholder="professor@escola.com"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="telefone" className={labelClasses}>Telefone</label>
                <input 
                  type="tel"
                  id="telefone"
                  value={form.telefone} 
                  onChange={e => setForm({...form, telefone: e.target.value})} 
                  className={inputClasses}
                  placeholder="(11) 99999-9999"
                />
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="endereco" className={labelClasses}>Endereço</label>
                <input 
                  type="text"
                  id="endereco"
                  value={form.endereco} 
                  onChange={e => setForm({...form, endereco: e.target.value})} 
                  className={inputClasses}
                  placeholder="Rua, número, bairro"
                />
              </div>
              
              <div>
                <label htmlFor="cep" className={labelClasses}>CEP</label>
                <input 
                  type="text"
                  id="cep"
                  value={form.cep} 
                  onChange={e => setForm({...form, cep: e.target.value})} 
                  className={inputClasses}
                  placeholder="00000-000"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Formação Acadêmica */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className={sectionTitleClasses}>
              <GraduationCap className="w-5 h-5 text-purple-600" />
              Formação Acadêmica
            </h3>
          </div>
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="formacao" className={labelClasses}>Formação</label>
                <input 
                  type="text"
                  id="formacao"
                  value={form.formacao} 
                  onChange={e => setForm({...form, formacao: e.target.value})} 
                  className={inputClasses}
                  placeholder="Ex: Licenciatura em Matemática"
                />
              </div>
              
              <div>
                <label htmlFor="especializacao" className={labelClasses}>Especialização</label>
                <input 
                  type="text"
                  id="especializacao"
                  value={form.especializacao} 
                  onChange={e => setForm({...form, especializacao: e.target.value})} 
                  className={inputClasses}
                  placeholder="Ex: Mestrado em Educação"
                />
              </div>
              
              <div>
                <label htmlFor="areaEnsino" className={labelClasses}>Área de Ensino</label>
                <div className="relative">
                  <select 
                    id="areaEnsino"
                    value={form.areaEnsinoId} 
                    onChange={e => setForm({...form, areaEnsinoId: e.target.value})} 
                    className={selectClasses}
                  >
                    <option value="">Selecione uma área</option>
                    {areas.map(a => (<option key={a.id} value={a.id}>{a.nome}</option>))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label htmlFor="cargaHoraria" className={labelClasses}>Carga Horária Máxima/Semana</label>
                <input 
                  type="number"
                  id="cargaHoraria"
                  value={form.cargaHorariaMaximaSemana} 
                  onChange={e => setForm({...form, cargaHorariaMaximaSemana: Number(e.target.value)})} 
                  className={inputClasses}
                  placeholder="40"
                  min="1"
                  max="60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Disponibilidade */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className={sectionTitleClasses}>
              <Calendar className="w-5 h-5 text-orange-600" />
              Disponibilidade
            </h3>
          </div>
          <div className={cardContentClasses}>
            <div className="space-y-6">
              <div>
                <label className={labelClasses}>Turnos Disponíveis</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                  {turnos.map(turno => (
                    <label key={turno} className="flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className={checkboxClasses}
                        checked={form.turnosDisponiveis.includes(turno)}
                        onChange={e => {
                          if (e.target.checked) {
                            setForm({...form, turnosDisponiveis: [...form.turnosDisponiveis, turno]})
                          } else {
                            setForm({...form, turnosDisponiveis: form.turnosDisponiveis.filter(t => t !== turno)})
                          }
                        }}
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        {turno.replace('_', ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className={labelClasses}>Dias da Semana Disponíveis</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-2">
                  {diasSemana.map(dia => (
                    <label key={dia} className="flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className={checkboxClasses}
                        checked={form.diasDisponiveis.includes(dia)}
                        onChange={e => {
                          if (e.target.checked) {
                            setForm({...form, diasDisponiveis: [...form.diasDisponiveis, dia]})
                          } else {
                            setForm({...form, diasDisponiveis: form.diasDisponiveis.filter(d => d !== dia)})
                          }
                        }}
                      />
                      <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                        {dia.charAt(0) + dia.slice(1).toLowerCase()}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label htmlFor="preferenciaSalas" className={labelClasses}>Preferência de Salas</label>
                <textarea 
                  id="preferenciaSalas"
                  rows={3}
                  value={form.preferenciaSalas} 
                  onChange={e => setForm({...form, preferenciaSalas: e.target.value})} 
                  className={inputClasses}
                  placeholder="Descreva preferências específicas para salas de aula..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 5: Dados Administrativos */}
        <div className={cardClasses}>
          <div className={cardHeaderClasses}>
            <h3 className={sectionTitleClasses}>
              <Building className="w-5 h-5 text-red-600" />
              Dados Administrativos
            </h3>
          </div>
          <div className={cardContentClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="dataAdmissao" className={labelClasses}>Data de Admissão</label>
                <input 
                  type="date"
                  id="dataAdmissao"
                  value={form.dataAdmissao} 
                  onChange={e => setForm({...form, dataAdmissao: e.target.value})} 
                  className={inputClasses}
                />
              </div>
              
              <div>
                <label htmlFor="status" className={labelClasses}>Status</label>
                <div className="relative">
                  <select 
                    id="status"
                    value={form.status} 
                    onChange={e => setForm({...form, status: e.target.value})} 
                    className={selectClasses}
                  >
                    <option value="ATIVO">Ativo</option>
                    <option value="INATIVO">Inativo</option>
                    <option value="LICENCA">Em Licença</option>
                    <option value="AFASTADO">Afastado</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label htmlFor="senha" className={labelClasses}>Senha Inicial</label>
                <input 
                  type="password"
                  id="senha"
                  value={form.senha} 
                  onChange={e => setForm({...form, senha: e.target.value})} 
                  className={inputClasses}
                  placeholder="Digite uma senha inicial"
                />
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  O professor poderá alterar a senha no primeiro acesso
                </p>
              </div>
              
              <div>
                <label htmlFor="observacoes" className={labelClasses}>Observações</label>
                <textarea 
                  id="observacoes"
                  rows={3}
                  value={form.observacoes} 
                  onChange={e => setForm({...form, observacoes: e.target.value})} 
                  className={inputClasses}
                  placeholder="Observações gerais sobre o professor..."
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Botões de Ação */}
        <div className="flex gap-4 pt-6">
          <button 
            type="submit" 
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 inline-flex items-center gap-2 transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            Cadastrar Professor
          </button>
          <button 
            type="button" 
            onClick={() => router.push('/professores')}
            className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg border border-gray-200 text-sm font-medium px-8 py-3 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-600 inline-flex items-center gap-2 transition-all duration-200"
          >
            <X className="w-4 h-4" />
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}
