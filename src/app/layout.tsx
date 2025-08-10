import './globals.css'

export const metadata = { title: 'Planeja Escola' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="overflow-x-hidden">
      <body className="min-h-screen bg-slate-50 dark:bg-gray-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
