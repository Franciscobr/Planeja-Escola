'use client'

import { useEffect, useRef, useState } from 'react'
import VChart from '@visactor/vchart'

export function PerformanceChart() {
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstanceRef = useRef<VChart | null>(null)
  const [isDark, setIsDark] = useState(false)

  // Detectar modo escuro
  useEffect(() => {
    const checkDarkMode = () => {
      const isDarkMode = document.documentElement.classList.contains('dark')
      setIsDark(isDarkMode)
    }

    // Verificação inicial
    checkDarkMode()

    // Observer para mudanças na classe dark
    const observer = new MutationObserver(checkDarkMode)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!chartRef.current) return

    // Tema personalizado para modo escuro
    const darkTheme = {
      background: 'transparent',
      colorScheme: {
        default: ['#2573EE', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4']
      },
      component: {
        axis: {
          domainLine: {
            style: {
              stroke: '#374151'
            }
          },
          grid: {
            style: {
              stroke: '#374151',
              strokeOpacity: 0.3
            }
          },
          label: {
            style: {
              fill: '#D1D5DB'
            }
          },
          title: {
            style: {
              fill: '#D1D5DB'
            }
          }
        },
        legend: {
          item: {
            label: {
              style: {
                fill: '#D1D5DB'
              }
            }
          }
        }
      }
    }

    const lightTheme = {
      background: 'transparent',
      colorScheme: {
        default: ['#2573EE', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4']
      },
      component: {
        axis: {
          domainLine: {
            style: {
              stroke: '#E5E7EB'
            }
          },
          grid: {
            style: {
              stroke: '#E5E7EB',
              strokeOpacity: 0.5
            }
          },
          label: {
            style: {
              fill: '#374151'
            }
          },
          title: {
            style: {
              fill: '#374151'
            }
          }
        },
        legend: {
          item: {
            label: {
              style: {
                fill: '#374151'
              }
            }
          }
        }
      }
    }

    const spec: any = {
      type: 'area',
      data: [
        {
          id: 'dataId',
          values: [
            { week: 'Week 01', students: 30, teachers: 20 },
            { week: 'Week 02', students: 45, teachers: 25 },
            { week: 'Week 03', students: 35, teachers: 22 },
            { week: 'Week 04', students: 50, teachers: 30 },
            { week: 'Week 05', students: 42, teachers: 28 },
            { week: 'Week 06', students: 55, teachers: 35 },
            { week: 'Week 07', students: 48, teachers: 32 },
            { week: 'Week 08', students: 60, teachers: 38 },
            { week: 'Week 09', students: 52, teachers: 36 },
            { week: 'Week 10', students: 65, teachers: 42 }
          ]
        }
      ],
      xField: 'week',
      yField: ['students', 'teachers'],
      color: ['#2573EE', '#10B981'],
      theme: isDark ? darkTheme : lightTheme,
      legends: {
        visible: true,
        orient: 'top' as const,
        padding: { bottom: 20 }
      },
      axes: [
        {
          orient: 'left',
          grid: { visible: true }
        },
        {
          orient: 'bottom',
          grid: { visible: false }
        }
      ]
    }

    // Remover instância anterior se existir
    if (chartInstanceRef.current) {
      chartInstanceRef.current.release()
    }

    const chart = new VChart(spec, { dom: chartRef.current })
    chartInstanceRef.current = chart
    chart.renderSync()

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.release()
      }
    }
  }, [isDark])

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Desempenho Escolar</h3>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <select className="appearance-none text-sm border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-1 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>Este Mês</option>
              <option>Mês Anterior</option>
              <option>Este Ano</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div ref={chartRef} className="w-full h-80"></div>
    </div>
  )
}
