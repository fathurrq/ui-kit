'use client'

import React from 'react'
import styles from './Input3D.module.css'

export interface Input3DProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Input3D: React.FC<Input3DProps> = ({ label, className = '', ...props }) => {
  return (
    <div className={styles.inputGroup}>
      {label && <label className={styles.label3d}>{label}</label>}
      <div className={styles.inputWrapper}>
        <input className={`${styles.input3d} ${className}`} {...props} />
        <div className={styles.inputBg}></div>
      </div>
    </div>
  )
}
