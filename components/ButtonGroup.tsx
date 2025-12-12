'use client'

import React from 'react'
import styles from './ButtonGroup.module.css'

export interface ButtonGroupProps {
  children: React.ReactNode
  className?: string
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ children, className = '' }) => {
  return (
    <div className={`${styles.btnGroup} ${className}`}>
      {children}
    </div>
  )
}
