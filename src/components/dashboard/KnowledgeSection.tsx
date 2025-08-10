'use client'

import { ArrowRight } from 'lucide-react'

export function KnowledgeSection() {
  return (
    <div className="bg-gradient-to-r from-orange-400 to-yellow-400 dark:from-orange-600 dark:to-yellow-600 rounded-xl p-6 text-white relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-lg font-semibold mb-2">Otimize sua Grade Escolar</h3>
        <h4 className="text-xl font-bold mb-3">Com Planejamento!</h4>
        <p className="text-sm opacity-90 mb-4 leading-relaxed">
          Nosso sistema utiliza algoritmos avançados para gerar grades escolares
          otimizadas, respeitando as preferências dos professores e maximizando a eficiência.
        </p>
        <button className="bg-white dark:bg-gray-800 text-orange-500 dark:text-orange-400 px-6 py-2 rounded-lg text-sm font-medium hover:bg-orange-50 dark:hover:bg-gray-700 transition-colors flex items-center space-x-2">
          <span>Gerar Grade Agora</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 w-16 h-16 bg-white/20 dark:bg-white/10 rounded-full"></div>
      <div className="absolute bottom-4 right-8 w-8 h-8 bg-white/20 dark:bg-white/10 rounded-full"></div>
      <div className="absolute top-1/2 right-0 w-20 h-20 bg-white/10 dark:bg-white/5 rounded-full transform translate-x-10"></div>
    </div>
  )
}
