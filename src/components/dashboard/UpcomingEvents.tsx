'use client'

import { Calendar, Clock, ArrowRight, Plus } from 'lucide-react'

const upcomingEvents = [
  {
    id: 1,
    date: '15',
    month: 'FEV',
    title: 'Reunião Pedagógica',
    subtitle: 'Planejamento 2025',
    time: '14:00',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    date: '20',
    month: 'FEV', 
    title: 'Conselho de Classe',
    subtitle: 'Avaliação Bimestral',
    time: '08:00',
    color: 'bg-[#2573EE]'
  }
]

export function UpcomingEvents() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Próximas Atividades</h3>
        <button className="text-sm text-[#2573EE] dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center space-x-1">
          <span>Ver mais</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4 mb-6">
        {upcomingEvents.map(event => (
          <div key={event.id} className="flex items-center space-x-4">
            <div className={`${event.color} text-white rounded-lg p-3 text-center min-w-[60px]`}>
              <div className="text-lg font-bold">{event.date}</div>
              <div className="text-xs">{event.month}</div>
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-gray-100">{event.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">{event.subtitle}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Clock className="h-3 w-3 text-gray-400 dark:text-gray-500" />
                <span className="text-xs text-gray-500 dark:text-gray-400">{event.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full bg-[#2573EE] text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
        <Plus className="h-4 w-4" />
        <span>Nova Atividade</span>
      </button>
    </div>
  )
}
