import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowUpRight, Award, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Copy, Medal, Trophy, X, ZoomIn } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { AWARDS, CERTS, CERT_GROUPS, logo, type Cert } from '@/data/content'
import { copy } from '@/lib/toast'
import { cn } from '@/lib/utils'

const KIND_ICON = { medal: Medal, trophy: Trophy, certificate: Award }

const alt = (c: Cert) => `${c.title} certificate issued to Elvin Harrizon by ${c.issuer}`
const shortId = (id: string) => (id.length > 16 ? `${id.slice(0, 8)}...${id.slice(-4)}` : id)

// A phone shows four certificates before the button, a wider screen two rows of four
function useNarrow() {
  return useSyncExternalStore(
    fn => {
      const media = window.matchMedia('(max-width: 700px)')
      media.addEventListener('change', fn)
      return () => media.removeEventListener('change', fn)
    },
    () => window.matchMedia('(max-width: 700px)').matches,
    () => false
  )
}

function Issuer({ cert }: { cert: Cert }) {
  return (
    <div className='flex items-center gap-3'>
      {cert.logo ? (
        <img className='logo-mark size-6' src={logo(cert.logo)} alt='' width={24} height={24} loading='lazy' decoding='async' />
      ) : (
        <span className='grid h-6 min-w-6 place-items-center rounded-[4px] bg-ink px-1 font-mono text-[10px] font-medium text-page'>
          {cert.seal}
        </span>
      )}
      <span className='text-[13px] leading-tight'>
        <b className='font-semibold text-ink'>{cert.issuer}</b>
        {cert.via && <small className='block text-[12px] text-muted'>via {cert.via}</small>}
      </span>
    </div>
  )
}

function CertAction({ cert, className }: { cert: Cert; className?: string }) {
  if (cert.verify) {
    return (
      <a
        href={cert.verify}
        target='_blank'
        rel='noopener'
        className={cn('inline-flex items-center gap-1 text-[13px] font-semibold text-accent-text hover:underline', className)}
      >
        Verify on {cert.verifyOn} <ArrowUpRight aria-hidden className='size-3.5' strokeWidth={2} />
      </a>
    )
  }
  if (cert.id) {
    return (
      <button
        type='button'
        onClick={() => copy(cert.id!)}
        className={cn('inline-flex items-center gap-1.5 font-mono text-[12px] text-ink hover:text-accent-text', className)}
      >
        <Copy aria-hidden className='size-3.5' strokeWidth={1.75} />
        <span className='sr-only'>Copy {cert.idLabel} </span>
        <span>{shortId(cert.id)}</span>
      </button>
    )
  }
  return <span className={cn('text-[12.5px] text-muted', className)}>{cert.note}</span>
}

/**
 * Awards as rubber stamps, the first one set large; under them the twelve certificates, filterable by issuer, each
 * opening in a viewer with its verification link or ID.
 */
export function Awards() {
  const narrow = useNarrow()
  const [filter, setFilter] = useState<string>('all')
  const [expanded, setExpanded] = useState(false)
  const [viewing, setViewing] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const limit = narrow ? 4 : 8
  const matching = CERTS.filter(c => filter === 'all' || c.group === filter)
  const visible = expanded ? matching : matching.slice(0, limit)
  const [featured, ...rest] = AWARDS

  const open = (index: number, opener: HTMLElement) => {
    openerRef.current = opener
    setViewing(index)
    dialogRef.current?.showModal()
  }
  const close = useCallback(() => dialogRef.current?.close(), [])
  const move = useCallback(
    (step: number) => setViewing(i => (i === null ? i : (i + step + visible.length) % visible.length)),
    [visible.length]
  )

  // Warm the neighbours so the arrows feel instant
  useEffect(() => {
    if (viewing === null) return
    ;[1, -1].forEach(step => {
      const next = visible[(viewing + step + visible.length) % visible.length]
      const img = new Image()
      img.src = `/certs/${next.file}.jpg`
    })
  }, [viewing, visible])

  const cert = viewing === null ? null : visible[viewing]
  const FeaturedIcon = KIND_ICON[featured.kind]

  return (
    <section id='awards' className='py-16 sm:py-24'>
      <div className='wrap'>
        <Reveal as='header' className='mb-12 sm:mb-16'>
          <h2 className='sec-title'>
            <em>Competitions</em> and certificates
          </h2>
          <p className='sec-lede mt-6'>Results in web technology and innovation competitions since 2022, plus twelve certifications.</p>
        </Reveal>

        <div className='grid gap-3 md:grid-cols-2'>
          <Reveal as='article' className='relative grid gap-6 overflow-hidden rounded-[12px] bg-paper p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-10 md:col-span-2'>
            <div className='stamp size-[132px] rotate-[-10deg] text-[12px] sm:size-[168px]'>
              <span>
                <FeaturedIcon aria-hidden className='mx-auto mb-1 size-6' strokeWidth={1.75} />
                <span className='block font-mono text-[24px] tracking-[0.02em]'>{featured.year}</span>
              </span>
            </div>
            <div>
              <p className='font-display text-[clamp(40px,5.6vw,84px)] leading-[0.88] font-black tracking-[-0.02em] text-accent uppercase'>
                {featured.rank}
              </p>
              <h3 className='mt-3 text-[clamp(20px,2vw,28px)] font-semibold text-ink'>{featured.event}</h3>
              <p className='mt-2 max-w-[60ch] text-[15px] leading-relaxed text-muted'>{featured.body}</p>
            </div>
          </Reveal>

          {rest.map((award, index) => {
            const Icon = KIND_ICON[award.kind]
            return (
              <Reveal
                key={award.event}
                as='article'
                delay={(index % 2) * 0.06}
                className='flex gap-5 rounded-[12px] border border-ink/15 p-6 sm:p-8'
              >
                <div className='stamp size-[76px] shrink-0 rotate-[8deg] text-[10px]'>
                  <span className='px-1'>
                    <Icon aria-hidden className='mx-auto mb-0.5 size-4' strokeWidth={1.75} />
                    <span className='block font-mono text-[11.5px] leading-tight tracking-[0.02em]'>{award.year}</span>
                  </span>
                </div>
                <div>
                  {award.rank && (
                    <p className='font-display text-[22px] leading-none font-black tracking-[-0.01em] text-accent-text uppercase'>
                      {award.rank}
                    </p>
                  )}
                  <h3 className={cn('font-semibold text-ink', award.rank ? 'mt-2 text-[17px]' : 'font-display text-[22px] leading-none font-black uppercase')}>
                    {award.event}
                  </h3>
                  <p className='mt-2 text-[14.5px] leading-relaxed text-muted'>{award.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div id='certificates' className='mt-20 flex flex-wrap items-end justify-between gap-6'>
          <h3 className='font-display text-[clamp(32px,4vw,56px)] leading-none font-black tracking-[-0.02em] text-ink uppercase'>
            Certifications <span className='align-super font-mono text-[16px] font-normal text-accent-text'>{CERTS.length}</span>
          </h3>
          <div role='group' aria-label='Filter certificates by issuer' className='flex flex-wrap gap-2'>
            {CERT_GROUPS.map(([group, label]) => {
              const count = group === 'all' ? CERTS.length : CERTS.filter(c => c.group === group).length
              const on = filter === group
              return (
                <button
                  key={group}
                  type='button'
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(group)
                    setExpanded(false)
                  }}
                  className={cn(
                    'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold transition-colors',
                    on ? 'border-ink bg-ink text-page' : 'border-ink/20 text-ink hover:border-ink'
                  )}
                >
                  {label}
                  <small className={cn('font-mono text-[11px] font-normal', on ? 'text-page/70' : 'text-muted')}>{count}</small>
                </button>
              )
            })}
          </div>
        </div>

        <ul className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {visible.map((c, index) => (
            <li key={c.file} className='flex flex-col rounded-[12px] border border-ink/15 p-3'>
              <button
                type='button'
                className='group relative overflow-hidden rounded-[8px] bg-paper p-3'
                aria-label={`View certificate: ${c.title}`}
                onClick={event => open(index, event.currentTarget)}
              >
                <img
                  src={`/certs/thumb/${c.file}.jpg`}
                  alt={alt(c)}
                  width={680}
                  height={Math.round((680 * c.h) / c.w)}
                  loading='lazy'
                  decoding='async'
                  className='h-auto w-full rounded-[4px] shadow-[0_10px_24px_-16px_rgb(23_20_18/0.6)] transition-transform duration-500 group-hover:scale-[1.02]'
                />
                <span aria-hidden className='absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold text-page opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100'>
                  <ZoomIn className='size-3.5' strokeWidth={2} /> View
                </span>
              </button>
              <div className='flex flex-1 flex-col px-2 pt-4 pb-2'>
                <Issuer cert={c} />
                <h4 className='mt-3 text-[15px] leading-snug font-semibold text-ink'>{c.title}</h4>
                <div className='mt-auto flex flex-wrap items-center justify-between gap-2 pt-4'>
                  <time dateTime={c.iso} className='font-mono text-[12px] text-muted'>
                    {c.date}
                  </time>
                  <CertAction cert={c} />
                </div>
              </div>
            </li>
          ))}
        </ul>

        {matching.length > limit && (
          <div className='mt-8 flex justify-center'>
            <button
              type='button'
              aria-expanded={expanded}
              onClick={() => setExpanded(value => !value)}
              className='inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-6 text-[13px] font-semibold tracking-[0.06em] text-ink uppercase hover:border-ink'
            >
              {expanded ? 'Show fewer' : `Show all ${matching.length} certificates`}
              {expanded ? <ChevronUp aria-hidden className='size-4' /> : <ChevronDown aria-hidden className='size-4' />}
            </button>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className='viewer'
        aria-labelledby='cert-title'
        onClose={() => {
          setViewing(null)
          openerRef.current?.focus()
        }}
        onClick={event => event.target === dialogRef.current && close()}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') move(1)
          if (event.key === 'ArrowLeft') move(-1)
        }}
      >
        {cert && (
          <div className='w-[min(94vw,1000px)] rounded-[12px] bg-page p-3 sm:p-4'>
            <div className='flex items-center justify-between gap-4 px-1 pb-3'>
              <span className='font-mono text-[13px] text-muted'>
                {viewing! + 1} / {visible.length}
              </span>
              <div className='flex gap-2'>
                <button type='button' className='grid size-10 place-items-center rounded-full border border-ink/20 text-ink hover:border-ink' aria-label='Previous certificate' onClick={() => move(-1)}>
                  <ChevronLeft className='size-4' />
                </button>
                <button type='button' className='grid size-10 place-items-center rounded-full border border-ink/20 text-ink hover:border-ink' aria-label='Next certificate' onClick={() => move(1)}>
                  <ChevronRight className='size-4' />
                </button>
                <button type='button' className='grid size-10 place-items-center rounded-full bg-ink text-page' aria-label='Close viewer' onClick={close} autoFocus>
                  <X className='size-4' />
                </button>
              </div>
            </div>
            <figure className='rounded-[8px] bg-paper p-2 sm:p-4'>
              <img
                src={`/certs/${cert.file}.jpg`}
                alt={alt(cert)}
                width={cert.w}
                height={cert.h}
                className='mx-auto h-auto max-h-[64dvh] w-auto max-w-full rounded-[4px]'
              />
            </figure>
            <div className='flex flex-wrap items-end justify-between gap-4 px-1 pt-4 pb-1'>
              <div>
                <p className='text-[13px] text-muted'>
                  {cert.issuer}
                  {cert.via ? `, via ${cert.via}` : ''}
                </p>
                <h3 id='cert-title' className='mt-1 text-[18px] font-semibold text-ink'>
                  {cert.title}
                </h3>
                <p className='mt-1 font-mono text-[12px] text-muted'>
                  {cert.date}
                  {cert.note ? `. ${cert.note}` : ''}
                </p>
              </div>
              {cert.verify ? (
                <a href={cert.verify} target='_blank' rel='noopener' className='inline-flex min-h-10 items-center gap-1.5 rounded-full border border-ink/25 px-4 text-[13px] font-semibold text-ink hover:border-ink'>
                  Verify on {cert.verifyOn} <ArrowUpRight aria-hidden className='size-3.5' />
                </a>
              ) : cert.id ? (
                <button type='button' onClick={() => copy(cert.id!)} className='inline-flex min-h-10 items-center gap-1.5 rounded-full border border-ink/25 px-4 text-[13px] font-semibold text-ink hover:border-ink'>
                  Copy {cert.idLabel} <Copy aria-hidden className='size-3.5' />
                </button>
              ) : null}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
