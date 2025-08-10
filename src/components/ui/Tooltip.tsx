'use client'

import React, { useState, useRef, useEffect } from 'react'

interface TooltipProps {
  content: string
  children: React.ReactElement
  placement?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
  offset?: number
}

export function Tooltip({ 
  content, 
  children, 
  placement = 'right',
  delay = 300,
  offset = 8 
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)

  const showTooltip = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    
    let x = 0, y = 0
    
    switch (placement) {
      case 'right':
        x = rect.right + offset
        y = rect.top + rect.height / 2
        break
      case 'left':
        x = rect.left - offset
        y = rect.top + rect.height / 2
        break
      case 'top':
        x = rect.left + rect.width / 2
        y = rect.top - offset
        break
      case 'bottom':
        x = rect.left + rect.width / 2
        y = rect.bottom + offset
        break
    }
    
    setPosition({ x, y })
    
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
      >
        {children}
      </div>
      {isVisible && (
                <div
          ref={tooltipRef}
          className="fixed z-[9999] px-2 py-1 text-xs text-white bg-gray-900 dark:bg-gray-700 dark:text-gray-100 rounded-md shadow-lg pointer-events-none transition-opacity duration-200"
          style={{
            left: placement === 'right' ? position.x : placement === 'left' ? position.x - 100 : position.x - 50,
            top: placement === 'top' ? position.y - 32 : placement === 'bottom' ? position.y : position.y - 12,
            transform: placement === 'left' ? 'translateX(-100%)' : placement === 'right' ? 'translateX(0)' : 'translateX(-50%)'
          }}
        >
          <span className="whitespace-nowrap">{content}</span>
          {/* Arrow */}
          <div
            className={`absolute w-2 h-2 bg-gray-900 dark:bg-gray-700 transform rotate-45 ${
              placement === 'right' ? '-left-1 top-1/2 -translate-y-1/2' :
              placement === 'left' ? '-right-1 top-1/2 -translate-y-1/2' :
              placement === 'top' ? 'left-1/2 -translate-x-1/2 -bottom-1' :
              'left-1/2 -translate-x-1/2 -top-1'
            }`}
          />
        </div>
      )}
    </div>
  )
}
