'use client'

import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Calendar, 
  DollarSign, 
  CalendarDays, 
  MessageSquare, 
  Bell,
  LogOut,
  User,
  BookOpen,
  School,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSidebar } from '../../contexts/SidebarContext'
import { Tooltip } from '../ui/Tooltip'

const menuItems = [
  { icon: LayoutDashboard, label: 'Painel de Controle', href: '/dashboard' },
  { icon: Users, label: 'Professores', href: '/professores' },
  { icon: School, label: 'Turmas', href: '/turmas' },
  { icon: BookOpen, label: 'Disciplinas', href: '/disciplinas' },
  { icon: Bell, label: 'Áreas de Ensino', href: '/areas' },
  { icon: Calendar, label: 'Grade de Horários', href: '/horarios' },
  { icon: CalendarDays, label: 'Planejamento', href: '/planejamento' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen, isMobile } = useSidebar()

  // Prevent horizontal scrollbars with controlled widths and overflow
  const desktopClasses = isCollapsed 
    ? 'w-16 flex-shrink-0' 
    : 'w-56 flex-shrink-0'
  
  const mobileClasses = isMobile 
    ? `fixed inset-y-0 left-0 z-50 transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out w-72 max-w-xs`
    : `${desktopClasses} transition-all duration-300 ease-in-out relative overflow-visible`

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setIsMobileOpen(true)}
          className="fixed top-4 left-4 z-40 p-2 bg-[#2573EE] dark:bg-gray-700 text-white rounded-lg shadow-lg md:hidden hover:bg-blue-700 dark:hover:bg-gray-600 transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>
      )}

      {/* Mobile Overlay */}
      {isMobile && isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`bg-gradient-to-b from-[#2573EE] to-blue-800 dark:from-gray-800 dark:to-gray-900 h-screen flex flex-col ${mobileClasses}`}>
        {/* Header */}
        <div className={`p-4 border-b border-blue-500/20 dark:border-gray-700/50 flex items-center ${isCollapsed && !isMobile ? 'justify-center px-2' : 'px-4'}`}>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white dark:bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <GraduationCap className="h-5 w-5 text-[#2573EE] dark:text-white" />
            </div>
            {(!isCollapsed || isMobile) && (
              <div className="min-w-0">
                <h1 className="text-white font-bold text-base truncate">PlanEscola</h1>
                <p className="text-blue-200 dark:text-gray-300 text-xs truncate">Sistema de Grade Escolar</p>
              </div>
            )}
          </div>
          
          {/* Close Button - Only for Mobile */}
          {isMobile && (
            <button
              onClick={() => setIsMobileOpen(false)}
              className="text-white hover:bg-blue-500/30 dark:hover:bg-gray-700/50 p-2 rounded-lg transition-colors cursor-pointer ml-auto"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Main Menu */}
        <div className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
          <div className={`${isCollapsed && !isMobile ? 'px-3' : 'px-3'}`}>
            {(!isCollapsed || isMobile) && (
              <h3 className="text-blue-200 dark:text-gray-300 text-xs font-semibold uppercase tracking-wider mb-4 px-3">
                Menu Principal
              </h3>
            )}
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                const linkElement = (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={isMobile ? () => setIsMobileOpen(false) : undefined}
                    className={`w-full flex items-center ${isCollapsed && !isMobile ? 'px-2 py-2 justify-center' : 'space-x-3 px-3 py-3'} rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-blue-600 text-[#2573EE] dark:text-white  shadow-lg dark:shadow-md'
                        : 'text-blue-100 dark:text-gray-300 hover:bg-blue-500/30 dark:hover:bg-gray-700/50 hover:text-white dark:hover:text-gray-100'
                    }`}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {(!isCollapsed || isMobile) && (
                      <span className="font-medium truncate">{item.label}</span>
                    )}
                  </Link>
                )

                return isCollapsed && !isMobile ? (
                  <Tooltip key={item.href} content={item.label} placement="right">
                    {linkElement}
                  </Tooltip>
                ) : linkElement
              })}
            </nav>
          </div>
        </div>

        {/* Bottom User Section */}
        <div className={`${isCollapsed && !isMobile ? 'p-2' : 'p-4'} border-t border-blue-500/20 dark:border-gray-700/50`}>
          {(!isCollapsed || isMobile) && (
            <div className="bg-blue-500/30 dark:bg-gray-700/50 rounded-lg p-3 mb-3">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-blue-400 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-white font-semibold text-sm truncate">Sistema Bahia</h4>
                  <p className="text-blue-200 dark:text-gray-300 text-xs truncate">Professor Administrador</p>
                </div>
              </div>
              <button className="w-full bg-white dark:bg-gray-700 text-[#2573EE] hover:text-white dark:text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-red-700 dark:hover:bg-red-700 transition-colors cursor-pointer">
                Sair
              </button>
            </div>
          )}
          
          {isCollapsed && !isMobile && (
            <div className="flex flex-col items-center space-y-1 px-1">
              <Tooltip content="Sistema Bahia" placement="right">
                <div className="w-full px-2 py-2 flex items-center justify-center cursor-pointer rounded-lg hover:bg-blue-500/30 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="w-8 h-8 bg-blue-400 dark:bg-gray-600 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                </div>
              </Tooltip>
              <Tooltip content="Sair" placement="right">
                <button className="w-full px-2 py-2 flex items-center justify-center rounded-lg hover:bg-blue-500/30 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                  <div className="w-8 h-8 bg-white dark:bg-gray-200 text-[#2573EE] dark:text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-50 dark:hover:bg-gray-100 transition-colors">
                    <LogOut className="h-4 w-4" />
                  </div>
                </button>
              </Tooltip>
            </div>
          )}
          
          {(!isCollapsed || isMobile) && (
            <div className="text-center">
              <p className="text-blue-200 dark:text-gray-400 text-xs">© 2025 All Rights Reserved</p>
              <p className="text-blue-300 dark:text-gray-300 text-xs font-medium">Governo da Bahia</p>
            </div>
          )}
        </div>

        {/* Decorative Elements - Contained within sidebar bounds */}
        {(!isCollapsed || isMobile) && (
          <>
            <div className="absolute bottom-16 left-4">
              <div className="w-8 h-8 bg-blue-400/20 dark:bg-gray-600/20 rounded-full"></div>
            </div>
            <div className="absolute bottom-24 right-4">
              <div className="w-6 h-6 bg-blue-300/20 dark:bg-gray-500/20 rounded-full"></div>
            </div>
          </>
        )}

        {/* Collapse/Expand Button - Desktop Only - Positioned on sidebar edge */}
        {!isMobile && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`absolute top-8 w-8 h-8 bg-white dark:bg-blue-600 border-2 border-gray-200 dark:border-gray-600  hover:text-white rounded-full flex items-center justify-center hover:bg-blue-900 dark:hover:bg-blue-900 hover:border-[#2573EE] dark:hover:border-blue-500 transition-all duration-200 cursor-pointer shadow-md z-20 ${isCollapsed ? '-right-4' : '-right-4'}`}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-gray-600 dark:text-white hover:text-white dark:hover:text-white transition-colors" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-gray-600 dark:text-white hover:text-white dark:hover:text-white transition-colors" />
            )}
          </button>
        )}
      </aside>
    </>
  )
}
