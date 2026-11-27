import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { GALLERY } from '@/data/content'

const PHOTOS = GALLERY.filter(item => item.kind === 'photo')

/**
 * The clip plays muted and on a loop while it is on screen and stops when it leaves. Nothing loads until the reader
 * is within half a screen of it. Reduced motion or a data saver keeps the poster and the browser's own controls.
 * A pause from the reader holds until they press play again.
 */
function Clip() {
  const ref = useRef<HTMLVideoElement>(null)
  const held = useRef(false)
  const [managed, setManaged] = useState(false)
  const [paused, setPaused] = useState(true)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    const saveData = !!nav.connection?.saveData || window.matchMedia('(prefers-reduced-data: reduce)').matches
    if (reduce || saveData || !('IntersectionObserver' in window)) return

    setManaged(true)
    video.controls = false
    video.muted = video.defaultMuted = true
    video.loop = true

    const sync = () => setPaused(video.paused)
    video.addEventListener('play', sync)
    video.addEventListener('pause', sync)
    // a browser can still refuse autoplay, Low Power Mode on iOS for one; it then shows paused with a play button
    const go = () => video.play()?.catch(sync)

    const near = new IntersectionObserver(
      ([entry], observer) => {
        if (entry.isIntersecting) {
          video.preload = 'auto'
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px 50% 0px' }
    )
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          if (!held.current) go()
        } else video.pause()
      },
      { threshold: [0, 0.35] }
    )
    near.observe(video)
    seen.observe(video)

    return () => {
      near.disconnect()
      seen.disconnect()
      video.removeEventListener('play', sync)
      video.removeEventListener('pause', sync)
    }
  }, [])

  const togglePlay = () => {
    const video = ref.current
    if (!video) return
    held.current = !video.paused
    if (held.current) video.pause()
    else video.play()?.catch(() => setPaused(true))
  }

  const toggleSound = () => {
    const video = ref.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  return (
    <div className='g-v relative overflow-hidden rounded-[12px] bg-[#0f0d0c]'>
      <video
        ref={ref}
        controls
        playsInline
        preload='none'
        poster='/blog/clip-poster.webp'
        width={576}
        height={1024}
        aria-label='Video, 15 seconds'
        className='size-full object-cover'
      >
        <source src='/blog/clip.mp4' type='video/mp4' />
      </video>
      {managed && (
        <div role='group' aria-label='Video controls' className='absolute bottom-3 left-3 flex gap-2'>
          <button
            type='button'
            onClick={togglePlay}
            aria-label={paused ? 'Play video' : 'Pause video'}
            className='grid size-10 place-items-center rounded-full bg-[#f6f4f0] text-[#171412] shadow-[0_6px_16px_-6px_rgb(0_0_0/0.6)] transition-transform hover:scale-105 active:scale-95'
          >
            {paused ? <Play className='size-4' fill='currentColor' /> : <Pause className='size-4' fill='currentColor' />}
          </button>
          <button
            type='button'
            onClick={toggleSound}
            aria-label='Sound'
            aria-pressed={!muted}
            className='grid size-10 place-items-center rounded-full bg-[#f6f4f0] text-[#171412] shadow-[0_6px_16px_-6px_rgb(0_0_0/0.6)] transition-transform hover:scale-105 active:scale-95'
          >
            {muted ? <VolumeX className='size-4' /> : <Volume2 className='size-4' />}
          </button>
        </div>
      )}
    </div>
  )
}

/** Eight photos and one clip, no captions: the pictures speak for themselves and nothing names people or places */
export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const [at, setAt] = useState<number | null>(null)

  const move = useCallback((step: number) => setAt(i => (i === null ? i : (i + step + PHOTOS.length) % PHOTOS.length)), [])

  useEffect(() => {
    if (at === null) return
    ;[1, -1].forEach(step => {
      const img = new Image()
      img.src = PHOTOS[(at + step + PHOTOS.length) % PHOTOS.length].full
    })
  }, [at])

  const photo = at === null ? null : PHOTOS[at]
  let photoIndex = -1

  return (
    <section id='gallery' className='py-16 sm:py-24'>
      <div className='wrap'>
        <Reveal as='header' className='mb-12 sm:mb-16'>
          <h2 className='sec-title'>
            <em>Behind</em> the work
          </h2>
        </Reveal>

        <div className='gallery'>
          {GALLERY.map((item, index) => {
            if (item.kind === 'clip') return <Clip key='clip' />
            photoIndex += 1
            const n = photoIndex
            return (
              <button
                key={item.full}
                type='button'
                className={`${item.area} group relative block overflow-hidden rounded-[12px] bg-paper`}
                aria-label={`Open photo ${n + 1} of ${PHOTOS.length}`}
                onClick={event => {
                  openerRef.current = event.currentTarget
                  setAt(n)
                  dialogRef.current?.showModal()
                }}
                style={{ cursor: 'zoom-in' }}
                data-index={index}
              >
                <img
                  src={item.sm}
                  srcSet={`${item.sm} ${item.sw}w, ${item.full} ${item.w}w`}
                  sizes={item.sizes}
                  alt=''
                  width={item.sw}
                  height={item.sh}
                  loading='lazy'
                  decoding='async'
                  className='size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]'
                />
                <span aria-hidden className='pointer-events-none absolute inset-0 rounded-[12px] ring-0 ring-accent transition-[box-shadow] ring-inset group-hover:ring-4 group-focus-visible:ring-4' />
              </button>
            )
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className='viewer'
        aria-label='Photo viewer'
        onClose={() => {
          setAt(null)
          openerRef.current?.focus()
        }}
        onClick={event => event.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') {
            event.preventDefault()
            move(1)
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            move(-1)
          }
        }}
      >
        {photo && (
          <div className='rounded-[12px] bg-page p-3'>
            <div className='flex items-center justify-between gap-4 px-1 pb-3'>
              <span className='font-mono text-[13px] text-muted'>
                {at! + 1} / {PHOTOS.length}
              </span>
              <div className='flex gap-2'>
                <button type='button' className='grid size-10 place-items-center rounded-full border border-ink/20 text-ink hover:border-ink' aria-label='Previous photo' onClick={() => move(-1)}>
                  <ChevronLeft className='size-4' />
                </button>
                <button type='button' className='grid size-10 place-items-center rounded-full border border-ink/20 text-ink hover:border-ink' aria-label='Next photo' onClick={() => move(1)}>
                  <ChevronRight className='size-4' />
                </button>
                <button type='button' className='grid size-10 place-items-center rounded-full bg-ink text-page' aria-label='Close viewer' onClick={() => dialogRef.current?.close()} autoFocus>
                  <X className='size-4' />
                </button>
              </div>
            </div>
            <img
              src={photo.full}
              alt={`Photo ${at! + 1} of ${PHOTOS.length}`}
              width={photo.w}
              height={photo.h}
              className='block h-auto max-h-[80dvh] w-auto max-w-[min(90vw,1076px)] rounded-[6px]'
            />
          </div>
        )}
      </dialog>
    </section>
  )
}
