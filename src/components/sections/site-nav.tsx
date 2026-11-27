import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useReducedMotion } from '@/lib/use-reduced-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { EMAIL } from '@/data/content'

const LINKS = [
  ['Work', 'work'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Awards', 'awards'],
  ['About', 'about'],
  ['Gallery', 'gallery']
] as const

const EASE = [0.16, 1, 0.3, 1] as const

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type='button'
      onClick={toggle}
      aria-label={dark ? 'Switch to the light theme' : 'Switch to the dark theme'}
      className={cn(
        'grid size-10 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink',
        className
      )}
    >
      {dark ? <Sun className='size-4' strokeWidth={1.75} /> : <Moon className='size-4' strokeWidth={1.75} />}
    </button>
  )
}

/**
 * The hero has its own navbar, so this bar stays away until the hero has scrolled off; then it drops in with every
 * section, the theme switch and Contact, and marks the section being read.
 */
export function SiteNav() {
  const [shown, setShown] = useState(false)
  const [current, setCurrent] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const sheetRef = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { threshold: 0.02 })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  // The section crossing the middle of the screen is the one being read
  useEffect(() => {
    // Contact is watched too, so no section stays marked once the reader is past the gallery
    const sections = [...LINKS.map(([, id]) => id), 'contact'].map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach(section => io.observe(section))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!shown) setOpen(false)
  }, [shown])

  useEffect(() => {
    if (!open) return
    sheetRef.current?.querySelector('a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <AnimatePresence>
      {shown && (
        <m.header
          className='fixed inset-x-0 top-3 z-40'
          initial={reduce ? false : { y: -84, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: -84, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className='wrap'>
            <nav
              aria-label='Sections'
              className='flex h-14 items-center gap-2 rounded-full border border-ink/12 bg-page/95 pr-2 pl-5 shadow-[0_10px_30px_-18px_rgb(23_20_18/0.5)] supports-[backdrop-filter]:bg-page/85 supports-[backdrop-filter]:backdrop-blur-md'
            >
              <a href='#top' className='mr-auto font-display text-[22px] leading-none font-black tracking-[-0.045em] text-accent uppercase'>
                Elvin
              </a>

              <ul className='hidden items-center gap-1 lg:flex'>
                {LINKS.map(([label, id]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={current === id ? 'location' : undefined}
                      className={cn(
                        'ea-nav-link inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-[13px] font-medium uppercase transition-colors',
                        current === id ? 'text-accent-text' : 'text-ink'
                      )}
                    >
                      {current === id && <span aria-hidden className='size-1.5 rounded-full bg-accent' />}
                      <span className='ea-roll'>
                        <span>{label}</span>
                        <span aria-hidden>{label}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <ThemeToggle className='ml-2' />
              <span className='hidden sm:block'>
                <InkButton label='Contact' href='#contact' icon='up-right' />
              </span>
              <button
                ref={burgerRef}
                type='button'
                className='grid size-10 place-items-center rounded-full border border-ink/20 text-ink lg:hidden'
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls='section-sheet'
                onClick={() => setOpen(value => !value)}
              >
                {open ? <X className='size-4' strokeWidth={1.75} /> : <Menu className='size-4' strokeWidth={1.75} />}
              </button>
            </nav>

            <AnimatePresence>
              {open && (
                <m.div
                  ref={sheetRef}
                  id='section-sheet'
                  className='mt-2 rounded-[12px] border border-ink/12 bg-page p-3 shadow-[0_24px_48px_-28px_rgb(23_20_18/0.6)] lg:hidden'
                  initial={reduce ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <ul className='grid grid-cols-2 gap-1'>
                    {[...LINKS, ['Contact', 'contact'] as const].map(([label, id]) => (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          onClick={() => setOpen(false)}
                          className='block rounded-[8px] px-3 py-3 font-display text-[22px] font-black tracking-[-0.02em] text-ink uppercase hover:bg-paper'
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className='mt-2 border-t border-ink/10 px-3 pt-3 font-mono text-[12px] text-muted'>{EMAIL}</p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </m.header>
      )}
    </AnimatePresence>
  )
}
