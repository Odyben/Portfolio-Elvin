import { useEffect, useState } from 'react'
import { useToast } from '@/lib/toast'
import { cn } from '@/lib/utils'

/** The copy confirmation: a pill that rises from the bottom edge for two seconds and is read out politely */
export function Toast() {
  const value = useToast()
  const [stamp, message] = value.split('\u0000')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (stamp === '0') return
    setVisible(true)
    const timer = window.setTimeout(() => setVisible(false), 2000)
    return () => window.clearTimeout(timer)
  }, [stamp])

  return (
    <p
      role='status'
      aria-live='polite'
      className={cn(
        'pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-page shadow-[0_16px_32px_-16px_rgb(23_20_18/0.6)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      )}
    >
      {message}
    </p>
  )
}
