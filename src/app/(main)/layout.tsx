'use client'

import { SidebarProvider, useSidebar } from '../../contexts/SidebarContext'
import { ThemeProvider } from '../../contexts/ThemeContext'
import { Sidebar } from '../../components/layout/Sidebar'
import { Header } from '../../components/layout/Header'

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const { isMobile } = useSidebar()

  return (
    <div className="flex w-full h-screen bg-gray-50 dark:bg-gray-900 overflow-x-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-4 md:p-6 overflow-y-auto overflow-x-hidden bg-gray-50 dark:bg-gray-900">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <MainLayoutContent>{children}</MainLayoutContent>
      </SidebarProvider>
    </ThemeProvider>
  )
}
