import { m } from 'motion/react'
import { useReducedMotion } from '@/lib/use-reduced-motion'
import type { ReactNode } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'article' | 'header' | 'figure'
}

/**
 * Settles a block into place the first time it scrolls into view, with the hero's long ease so the page reads as
 * one sequence. It only lifts and fades, so nothing reflows; with reduced motion it is simply there.
 */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = m[as]

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}
