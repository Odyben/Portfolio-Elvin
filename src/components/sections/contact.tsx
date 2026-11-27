import { ArrowUp, ArrowUpRight, Download } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { Reveal } from '@/components/reveal'
import { ThemeToggle } from '@/components/sections/site-nav'
import { CV, EMAIL, GITHUB } from '@/data/content'
import { copy } from '@/lib/toast'

/**
 * The close: the offer in the page's biggest type, the address as the one thing to click, and the facts a recruiter
 * looks for. The footer carries the theme switch and the way back up.
 */
export function Contact() {
  return (
    <section id='contact' className='pt-20 pb-8 sm:pt-28'>
      <div className='wrap'>
        <Reveal>
          <h2 className='sec-title max-w-[14ch]'>
            <em>Available</em> for IT roles in Sarawak.
          </h2>
          <p className='mt-6 text-[clamp(20px,2.2vw,30px)] font-medium text-muted'>Let me know what you need.</p>
        </Reveal>

        <Reveal delay={0.08} className='mt-12'>
          <a
            href={`mailto:${EMAIL}`}
            className='group inline-flex max-w-full items-end gap-3 border-b-[3px] border-accent pb-2 font-display text-[clamp(22px,4.4vw,64px)] leading-none font-black tracking-[-0.03em] break-all text-ink transition-colors hover:text-accent-text'
          >
            {EMAIL}
            <ArrowUpRight aria-hidden className='size-[0.8em] shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1' strokeWidth={2.5} />
          </a>
        </Reveal>

        <Reveal delay={0.12} className='mt-10 flex flex-wrap gap-3'>
          <InkButton label='Copy email' onClick={() => copy(EMAIL)} />
          <a href={CV} download className='ea-cta'>
            <span className='ea-cta-label'>Download CV</span>
            <span aria-hidden className='ea-cta-mark'>
              <Download className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
              <Download className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
            </span>
          </a>
        </Reveal>

        <dl className='mt-16 grid max-w-3xl gap-6 border-t-2 border-ink pt-6 sm:grid-cols-2'>
          <div>
            <dt className='text-[14px] text-muted'>GitHub</dt>
            <dd className='mt-1 text-[18px] font-semibold text-ink'>
              <a href={GITHUB} target='_blank' rel='noopener' className='ea-link inline-flex min-h-10 items-center'>
                github.com/Odyben
              </a>
            </dd>
          </div>
          <div>
            <dt className='text-[14px] text-muted'>Based in</dt>
            <dd className='mt-1 flex min-h-10 items-center text-[18px] font-semibold text-ink'>Sri Aman, Sarawak</dd>
          </div>
        </dl>

        <footer className='mt-24 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-ink/15 pt-6 text-[14px] text-muted'>
          <span>&copy; 2026 Elvin Harrizon</span>
          <span className='font-mono text-[12.5px]'>Built with React, Tailwind CSS and Motion</span>
          <span className='ml-auto flex items-center gap-2'>
            <ThemeToggle />
            <a
              href='#top'
              className='inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/20 px-4 text-[13px] font-semibold tracking-[0.06em] text-ink uppercase hover:border-ink'
            >
              Back to top <ArrowUp aria-hidden className='size-4' />
            </a>
          </span>
        </footer>
      </div>
    </section>
  )
}
