'use client'

import { Users, GraduationCap, Calendar, FileText } from 'lucide-react'
import { StatCard } from '../../../components/dashboard/StatCard'
import { PerformanceChart } from '../../../components/dashboard/PerformanceChart'
import { EventCalendar } from '../../../components/dashboard/EventCalendar'
import { KnowledgeSection } from '../../../components/dashboard/KnowledgeSection'
import { UpcomingEvents } from '../../../components/dashboard/UpcomingEvents'
import { FinanceChart } from '../../../components/dashboard/FinanceChart'

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Painel de Controle</h1>
          <p className="text-gray-600 dark:text-gray-400">Bem-vindo ao PlanEscola - Sistema de Grade Escolar da Bahia</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total de Estudantes"
          value="6,825"
          icon={<GraduationCap className="h-6 w-6" />}
          color="blue"
        />
        <StatCard
          title="Total de Professores"
          value="654"
          icon={<Users className="h-6 w-6" />}
          color="green"
        />
        <StatCard
          title="Turmas Ativas"
          value="156"
          icon={<Calendar className="h-6 w-6" />}
          color="purple"
        />
        <StatCard
          title="Disciplinas"
          value="97"
          icon={<FileText className="h-6 w-6" />}
          color="orange"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Performance Chart */}
          <PerformanceChart />
          
          {/* Knowledge Section and Calendar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <KnowledgeSection />
            <EventCalendar />
          </div>
        </div>

        {/* Right Column - Events and Finance */}
        <div className="space-y-6">
          <UpcomingEvents />
          <FinanceChart />
        </div>
      </div>
    </div>
  )
}
