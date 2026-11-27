import { BadgeCheck, Cable, Code, Database, Monitor, Network, ShieldCheck, Users, Wrench, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { JOBS, type DutyIcon } from '@/data/content'
import { cn } from '@/lib/utils'

const ICONS: Record<DutyIcon, LucideIcon> = {
  seal: BadgeCheck,
  wrench: Wrench,
  network: Network,
  shield: ShieldCheck,
  code: Code,
  zap: Zap,
  database: Database,
  monitor: Monitor,
  cable: Cable,
  users: Users
}

/**
 * Each role is filed under its year, set in outlined capitals the way the hero's spotlight draws the name; the
 * role held now is the one year filled in orange.
 */
export function Experience() {
  return (
    <section id='experience' className='py-16 sm:py-24'>
      <div className='wrap'>
        <Reveal as='header' className='mb-12 sm:mb-16'>
          <h2 className='sec-title'>
            <em>Where</em> I have worked
          </h2>
          <p className='sec-lede mt-6'>
            From a technician internship in 2023 to hospital ICT operations today, across development, databases, networks and user support.
          </p>
        </Reveal>

        <ol>
          {JOBS.map(job => (
            <li key={job.iso} className='grid gap-6 border-t-2 border-ink py-10 lg:grid-cols-12 lg:gap-x-12 lg:py-14'>
              <Reveal className='lg:col-span-4'>
                <p
                  aria-hidden
                  className={cn(
                    'font-display text-[clamp(72px,10vw,150px)] leading-[0.8] font-black tracking-[-0.03em]',
                    job.now ? 'text-accent' : 'outline-type'
                  )}
                >
                  {job.iso.slice(0, 4)}
                </p>
                <p className='mt-4 font-mono text-[13px] text-muted'>
                  <time dateTime={job.iso}>{job.when}</time>
                </p>
                <ul className='mt-3 flex flex-wrap gap-2'>
                  {job.chips.map(chip => (
                    <li
                      key={chip.text}
                      className={cn(
                        'rounded-full border px-3 py-1 text-[12px] font-semibold tracking-[0.06em] uppercase',
                        chip.solid ? 'border-accent bg-accent text-[#171412]' : 'border-ink/25 text-ink'
                      )}
                    >
                      {chip.text}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className='lg:col-span-8' delay={0.08}>
                <h3 className='font-display text-[clamp(26px,3vw,42px)] leading-[0.98] font-black tracking-[-0.015em] text-ink uppercase'>
                  <span lang={job.titleLang}>{job.title}</span>
                  {job.translation && (
                    <span className='mt-2 block font-sans text-[18px] font-medium tracking-normal text-muted normal-case'>
                      <span className='sr-only'> (</span>
                      {job.translation}
                      <span className='sr-only'>)</span>
                    </span>
                  )}
                </h3>
                <p className='mt-3 text-[16px] font-semibold text-ink'>{job.org}</p>

                <ul className='mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2'>
                  {job.duties.map(duty => {
                    const Icon = ICONS[duty.icon]
                    return (
                      <li key={duty.title} className='flex gap-4'>
                        <span className='grid size-10 shrink-0 place-items-center rounded-full bg-paper text-accent-text'>
                          <Icon aria-hidden className='size-[18px]' strokeWidth={1.75} />
                        </span>
                        <div>
                          <h4 className='text-[16px] font-semibold text-ink'>{duty.title}</h4>
                          <p className='mt-1 text-[15px] leading-relaxed text-muted'>{duty.body}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
