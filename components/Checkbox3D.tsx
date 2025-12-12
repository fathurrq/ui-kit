'use client'

import React from 'react'
import styles from './Checkbox3D.module.css'

export interface Checkbox3DProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export const Checkbox3D: React.FC<Checkbox3DProps> = ({ label, className = '', ...props }) => {
  return (
    <label className={`${styles.checkboxWrapper} ${className}`}>
      <input type="checkbox" className={styles.checkboxInput} {...props} />
      <div className={styles.checkboxBox}></div>
      <span className={styles.checkboxLabel}>{label}</span>
    </label>
  )
}
