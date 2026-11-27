import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useReducedMotion } from '@/lib/use-reduced-motion'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { PROJECTS, logo, type Project } from '@/data/content'
import { cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as const

function Shot({ project, className }: { project: Project; className?: string }) {
  const { shot } = project
  return (
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.w}
      height={shot.h}
      loading='lazy'
      decoding='async'
      className={cn('block h-auto max-h-full w-auto max-w-full rounded-[6px] shadow-[0_22px_44px_-24px_rgb(23_20_18/0.55)]', className)}
    />
  )
}

/**
 * The work as a proof sheet. On a wide screen the screenshot sits pinned on a sheet of paper at the left while the
 * five briefs scroll past on the right; whichever brief crosses the middle of the screen swaps its print onto the
 * sheet, and the stamp in the corner takes its year and field. On a phone each brief carries its own screenshot.
 */
export function Work() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const index = refs.current.indexOf(entry.target as HTMLElement)
          if (index > -1) setActive(index)
        })
      },
      { rootMargin: '-48% 0px -48% 0px' }
    )
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const current = PROJECTS[active]
  const [year, field] = current.chips

  return (
    <section id='work' className='py-16 sm:py-24'>
      <div className='wrap'>
        <Reveal as='header' className='mb-12 sm:mb-16'>
          <h2 className='sec-title'>
            <em>Systems</em> I have shipped
          </h2>
          <p className='sec-lede mt-6'>
            Five builds for a hospital, a school, an enterprise vendor team, an optical store and a polytechnic programme.
          </p>
        </Reveal>

        <div className='lg:grid lg:grid-cols-12 lg:gap-x-12'>
          {/* The pinned sheet, wide screens only */}
          <div className='hidden lg:col-span-7 lg:block'>
            <div className='sticky top-24 flex h-[calc(100dvh-8rem)] max-h-[760px] items-center'>
              <div className='relative aspect-[3/2] max-h-full w-full rotate-[-1deg] rounded-[12px] bg-paper p-8 xl:p-10'>
                <div className='relative grid h-full place-items-center'>
                  <AnimatePresence initial={false}>
                    <m.div
                      key={current.id}
                      className='absolute inset-0 grid place-items-center'
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, rotate: 1.2 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, rotate: -0.8 }}
                      transition={{ duration: reduce ? 0.2 : 0.7, ease: EASE }}
                    >
                      <Shot project={current} className='rotate-[1deg]' />
                    </m.div>
                  </AnimatePresence>
                </div>

                {/* The stamp takes the year and field of the brief being read */}
                <div className='absolute -top-7 -right-6 rotate-[12deg]'>
                  <AnimatePresence mode='wait' initial={false}>
                    <m.div
                      key={current.id}
                      className={cn(
                        'stamp size-[104px] bg-page text-[10.5px]',
                        field?.solid && 'bg-accent text-[#171412]'
                      )}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.6, rotate: -24 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: reduce ? 0.15 : 0.45, ease: EASE }}
                    >
                      <span className='px-3'>
                        <span className='block font-mono text-[15px] tracking-[0.04em]'>{year.text}</span>
                        {field?.text}
                      </span>
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <ol className='lg:col-span-5'>
            {PROJECTS.map((project, index) => (
              <li
                key={project.id}
                ref={el => {
                  refs.current[index] = el
                }}
                className={cn(
                  'border-t border-ink/15 py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-12 lg:transition-opacity lg:duration-500',
                  index !== active && 'lg:opacity-40'
                )}
              >
                <Reveal>
                  <div className='mb-6 rounded-[12px] bg-paper p-4 sm:p-6 lg:hidden'>
                    <Shot project={project} className='mx-auto' />
                  </div>

                  <p className='font-mono text-[12.5px] tracking-[0.02em] text-muted'>{project.eyebrow}</p>
                  <h3 className='mt-3 font-display leading-[0.92] font-black tracking-[-0.02em] uppercase'>
                    <span className='block text-[clamp(38px,4.6vw,64px)] text-ink'>{project.title[0]}</span>
                    <span className='outline-type block text-[clamp(26px,3vw,42px)]'>{project.title[1]}</span>
                  </h3>
                  <p className='mt-5 text-[16px] font-semibold text-ink'>{project.role}</p>
                  <p className='mt-2 max-w-[52ch] text-[16px] leading-relaxed text-muted'>{project.desc}</p>
                  <ul className='mt-5 space-y-2'>
                    {project.points.map(point => (
                      <li key={point} className='flex gap-3 text-[15px] leading-snug text-ink'>
                        <Check aria-hidden className='mt-0.5 size-4 shrink-0 text-accent' strokeWidth={2.25} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className='mt-6 flex flex-wrap items-center gap-x-4 gap-y-3'>
                    <ul className='flex items-center gap-3' aria-label='Built with'>
                      {project.tech.map(([slug, name]) => (
                        <li key={slug}>
                          <img className='logo-mark size-5' src={logo(slug)} alt={name} title={name} width={20} height={20} loading='lazy' decoding='async' />
                        </li>
                      ))}
                    </ul>
                    <span className='font-mono text-[12.5px] text-muted'>{project.note}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
