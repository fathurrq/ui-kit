'use client'

import React from 'react'
import styles from './FloatingActionButton.module.css'

export interface FloatingActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode
  tooltip?: string
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ 
  icon = '+', 
  tooltip = 'Create New',
  position = 'bottom-right',
  className = '',
  ...props 
}) => {
  const positionClass = styles[position.replace('-', '')]
  
  return (
    <div className={`${styles.fabWrapper} ${positionClass} ${className}`}>
      <button className={styles.btnFab} {...props}>
        <div className={styles.fabSide}></div>
        <div className={styles.fabTop}>
          <span className={styles.iconPlus}>{icon}</span>
        </div>
      </button>
      {tooltip && <div className={styles.fabTooltip}>{tooltip}</div>}
    </div>
  )
}
