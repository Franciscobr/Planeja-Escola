'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

export function FinanceChart() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">School Finance</h3>
        <div className="flex items-center space-x-2">
          <button className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">Monthly</button>
          <button className="text-xs bg-[#2573EE]/10 dark:bg-[#2573EE]/20 text-[#2573EE] dark:text-blue-400 px-2 py-1 rounded">Weekly</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">$ 469,244.08</p>
            <p className="text-sm text-green-600 dark:text-green-400">+12.5% from last month</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
            <TrendingDown className="h-6 w-6 text-orange-600 dark:text-orange-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">$ 33,456</p>
            <p className="text-sm text-orange-600 dark:text-orange-400">-8.2% from last month</p>
          </div>
        </div>
      </div>

      {/* Simple chart representation */}
      <div className="relative h-32">
        <div className="absolute bottom-0 left-0 w-full flex items-end space-x-2">
          {[40, 60, 35, 80, 50, 90, 70].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center space-y-1">
              <div 
                className={`w-full rounded-t ${index % 2 === 0 ? 'bg-green-500 dark:bg-green-400' : 'bg-orange-500 dark:bg-orange-400'}`}
                style={{ height: `${height}%` }}
              ></div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
