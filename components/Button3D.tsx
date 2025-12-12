'use client'

import React from 'react'
import styles from './Button3D.module.css'

export type ButtonVariant = 'default' | 'blue' | 'red'

export interface Button3DProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: React.ReactNode
}

export const Button3D: React.FC<Button3DProps> = ({ 
  variant = 'default', 
  children, 
  className = '',
  ...props 
}) => {
  const variantClass = variant !== 'default' ? styles[`btn${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : ''
  
  return (
    <button 
      className={`${styles.btn3d} ${variantClass} ${className}`}
      {...props}
    >
      <div className={styles.shadowLayer}></div>
      <div className={styles.bottom}></div>
      <div className={styles.top}>{children}</div>
    </button>
  )
}
