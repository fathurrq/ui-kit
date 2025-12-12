'use client'

import React from 'react'
import styles from './Card3D.module.css'

export interface Card3DProps {
  image?: string
  emoji?: string
  tag?: string
  title: string
  description?: string
  children?: React.ReactNode
  className?: string
}

export const Card3D: React.FC<Card3DProps> = ({ 
  image, 
  emoji, 
  tag, 
  title, 
  description, 
  children,
  className = '' 
}) => {
  return (
    <div className={`${styles.productCard} ${className}`}>
      <div className={styles.productImage}>
        {image ? <img src={image} alt={title} /> : emoji || '📦'}
      </div>
      <div className={styles.productContent}>
        {tag && <span className={styles.tag}>{tag}</span>}
        <h3 className={styles.productTitle}>{title}</h3>
        {description && <p className={styles.productDescription}>{description}</p>}
        {children}
      </div>
    </div>
  )
}
