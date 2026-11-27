import { Reveal } from '@/components/reveal'
import { STACK, STATS, logo } from '@/data/content'

/**
 * The record at a glance, set as four giant numerals on a ruled line, then the one marquee on the page: the
 * stack, as logos only, drifting under it.
 */
export function Record() {
  const names = STACK.map(([, name]) => name).join(', ')

  return (
    <section aria-label='Record at a glance' className='pt-10 pb-16 sm:pt-16 lg:pb-24'>
      <div className='wrap'>
        <dl className='grid grid-cols-2 border-t-2 border-ink lg:grid-cols-4'>
          {STATS.map((stat, index) => {
            const [whole, part] = stat.value.split('/')
            return (
              <Reveal
                key={stat.label}
                delay={index * 0.06}
                className='flex flex-col-reverse justify-end gap-2 border-ink/15 pt-6 pr-4 pb-6 odd:border-r lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:nth-child(even)]:pl-4 lg:[&:nth-child(even)]:pl-6'
              >
                <dt className='max-w-[18ch] text-[14px] leading-snug text-muted sm:text-[15px]'>{stat.label}</dt>
                <dd className='font-display text-[clamp(56px,8vw,120px)] leading-[0.85] font-black tracking-[-0.03em] text-ink'>
                  {whole}
                  {part && <span className='text-accent'>/{part}</span>}
                </dd>
              </Reveal>
            )
          })}
        </dl>
      </div>

      <div className='marquee mt-10 sm:mt-14' role='img' aria-label={`Technologies used: ${names}`}>
        <div className='marquee-track'>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined} className='flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16'>
              {STACK.map(([slug, name]) => (
                <li key={slug} className='shrink-0'>
                  <img className='logo-mark size-7 sm:size-8' src={logo(slug)} alt='' width={32} height={32} loading='lazy' decoding='async' title={name} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
