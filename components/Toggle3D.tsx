'use client'

import React from 'react'
import styles from './Toggle3D.module.css'

export interface Toggle3DProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export const Toggle3D: React.FC<Toggle3DProps> = ({ label, className = '', ...props }) => {
  return (
    <div className={`${styles.toggleWrapper} ${className}`}>
      <span className={styles.toggleLabel}>{label}</span>
      <label className={styles.toggleSwitch}>
        <input type="checkbox" className={styles.toggleInput} {...props} />
        <span className={styles.toggleSlider}></span>
      </label>
    </div>
  )
}
