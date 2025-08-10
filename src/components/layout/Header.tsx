'use client'

import { Search, Bell, ChevronDown, Sun, Moon } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark'
    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.setAttribute('data-theme', savedTheme)
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 px-4 md:px-6 py-4 flex items-center justify-between">
      {/* Left side - Search */}
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-4 w-4" />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2573EE] focus:border-transparent cursor-pointer"
          />
        </div>
      </div>

      {/* Right side - Notifications and Profile */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Change Period Dropdown */}
        <div className="hidden sm:flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 px-3 py-2 rounded-lg cursor-pointer">
          <span className="text-sm text-[#2573EE] dark:text-blue-400">Período Letivo</span>
          <ChevronDown className="h-4 w-4 text-[#2573EE] dark:text-blue-400" />
        </div>

        {/* New Admission Button */}
        <button className="bg-[#2573EE] text-white px-2 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer">
          <span className="hidden md:inline">+ Gerar Grade</span>
          <span className="md:hidden">+</span>
        </button>

        {/* Notification Icons */}
        <div className="flex items-center space-x-2 md:space-x-3">
          {/* Notifications */}
          <div className="relative">
            <Bell className="h-5 w-5 text-gray-500 dark:text-gray-400 hover:text-[#2573EE] dark:hover:text-blue-400 cursor-pointer transition-colors" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              1
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5 text-gray-500 hover:text-[#2573EE] transition-colors" />
            ) : (
              <Sun className="h-5 w-5 text-gray-400 hover:text-yellow-500 transition-colors" />
            )}
          </button>

          {/* Profile */}
          <div className="flex items-center space-x-2 md:space-x-3 pl-2 md:pl-3 border-l border-gray-200 dark:border-gray-600 cursor-pointer">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">ADMIN BAHIA</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Administrador</div>
            </div>
            <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-[#2573EE] flex items-center justify-center">
              <span className="text-white font-medium text-xs md:text-sm">AB</span>
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400 dark:text-gray-500 hidden sm:block" />
          </div>
        </div>
      </div>
    </header>
  )
}
