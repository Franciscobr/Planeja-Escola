'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 0)) // January 2022

  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ]

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => null)

  const events = {
    6: 'event',
    14: 'event',
    21: 'event',
    28: 'event'
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Calendário Escolar</h3>
        <div className="flex items-center space-x-2">
          <select 
            value={months[currentDate.getMonth()]}
            onChange={(e) => {
              const monthIndex = months.indexOf(e.target.value)
              setCurrentDate(new Date(currentDate.getFullYear(), monthIndex))
            }}
            className="text-sm border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-1"
          >
            {months.map(month => (
              <option key={month} value={month}>{month}</option>
            ))}
          </select>
          <select 
            value={currentDate.getFullYear()}
            onChange={(e) => {
              setCurrentDate(new Date(parseInt(e.target.value), currentDate.getMonth()))
            }}
            className="text-sm border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-1"
          >
            <option value="2021">2021</option>
            <option value="2022">2022</option>
            <option value="2023">2023</option>
          </select>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
            {day}
          </div>
        ))}
        
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} className="h-10"></div>
        ))}
        
        {days.map(day => (
          <div
            key={day}
            className={`h-10 flex items-center justify-center text-sm cursor-pointer rounded-lg transition-colors ${
              events[day as keyof typeof events]
                ? 'bg-[#2573EE]/10 dark:bg-[#2573EE]/20 text-[#2573EE] dark:text-blue-400 font-medium'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100'
            }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  )
}
