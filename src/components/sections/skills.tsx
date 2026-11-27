import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'
import { Code, Cpu, Database, MessageCircle, Network, Server, ShieldCheck, Terminal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { CODE, SKILLS, logo } from '@/data/content'
import { cn } from '@/lib/utils'

const INFRA_ICONS: Record<string, LucideIcon> = { network: Network, server: Server, shield: ShieldCheck, database: Database }
const PLAIN_ICONS: Record<string, LucideIcon> = {
  'VS Code': Code,
  'Antigravity IDE': Terminal,
  ChatGPT: MessageCircle,
  'Local LLM agents': Cpu
}

function Tags({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {tags.map(tag => (
        <li key={tag} className='rounded-full border border-current/25 px-3 py-1 text-[12.5px] font-medium'>
          {tag}
        </li>
      ))}
    </ul>
  )
}

function Tools({ tools, size = 'md' }: { tools: readonly (readonly [string | null, string])[]; size?: 'md' | 'lg' }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', size === 'lg' && 'gap-3')}>
      {tools.map(([slug, name]) => {
        const Plain = PLAIN_ICONS[name]
        return (
          <li key={name} className='inline-flex items-center gap-2 rounded-full bg-page px-3 py-2 text-[14px] font-medium text-ink'>
            {slug ? (
              <img className='logo-mark size-[18px]' src={logo(slug)} alt='' width={18} height={18} loading='lazy' decoding='async' />
            ) : Plain ? (
              <Plain aria-hidden className='size-[18px]' strokeWidth={1.75} />
            ) : null}
            {name}
          </li>
        )
      })}
    </ul>
  )
}

/** The directory search, typed out once the cell is in view; a reader who asks for less motion gets it whole */
function TypedCode() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLPreElement>(null)
  const total = useMemo(() => CODE.reduce((sum, line) => sum + line.reduce((s, [, t]) => s + t.length, 0) + 1, 0), [])
  const [count, setCount] = useState(0)
  const [go, setGo] = useState(false)

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGo(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  useEffect(() => {
    if (!go || count >= total) return
    const timer = window.setTimeout(() => setCount(c => c + 1), 14 + Math.random() * 28)
    return () => window.clearTimeout(timer)
  }, [go, count, total])

  const shown = reduce ? total : count
  let left = shown
  let caretLine = shown >= total ? CODE.length - 1 : -1

  // Each line takes its characters plus one beat for the line break; the caret sits where typing has got to
  const lines = CODE.map((line, li) => {
    const length = line.reduce((sum, [, text]) => sum + text.length, 0)
    let take = Math.max(0, Math.min(length, left))
    if (caretLine === -1 && left <= length) caretLine = li
    left -= length + 1
    const parts: ReactNode[] = []
    for (const [cls, text] of line) {
      if (take <= 0) break
      const piece = text.slice(0, take)
      take -= piece.length
      parts.push(
        <span key={parts.length} className={cls || undefined}>
          {piece}
        </span>
      )
    }
    return parts
  })

  return (
    <pre ref={ref} className='code' tabIndex={0} role='region' aria-label='Laravel controller that searches the staff extension directory'>
      {lines.map((parts, li) => (
        <span key={li} className='block min-h-[1.72em]'>
          {parts}
          {!reduce && go && li === caretLine && <span className='caret' aria-hidden />}
        </span>
      ))}
    </pre>
  )
}

/**
 * Six cells, one per discipline, sized by how much each holds: the code cell in ink, the infrastructure cell in
 * the accent, the rest on paper.
 */
export function Skills() {
  const { backend, frontend, data, infra, tooling, ai } = SKILLS

  return (
    <section id='skills' className='py-16 sm:py-24'>
      <div className='wrap'>
        <Reveal as='header' className='mb-12 sm:mb-16'>
          <h2 className='sec-title'>
            <em>Interface</em> to server room
          </h2>
          <p className='sec-lede mt-6'>
            What I use to take a system from database schema to a deployed interface, and to keep it running afterwards.
          </p>
        </Reveal>

        <div className='grid gap-3 lg:grid-cols-12'>
          <Reveal as='article' className='flex flex-col rounded-[12px] bg-[#1c1916] p-6 text-[#f2ede6] ring-1 ring-white/5 sm:p-8 lg:col-span-7 lg:row-span-2'>
            <h3 className='font-display text-[32px] leading-none font-black tracking-[-0.02em] uppercase'>{backend.title}</h3>
            <p className='mt-3 max-w-[48ch] text-[15px] leading-relaxed text-[#bdb5ad]'>{backend.body}</p>
            <div className='mt-6 flex-1 rounded-[8px] bg-[#13110f] p-5'>
              <p className='mb-3 font-mono text-[12px] text-[#8f877f]'>{backend.file}</p>
              <TypedCode />
            </div>
            <Tags tags={backend.tags} className='mt-6 text-[#f2ede6]' />
          </Reveal>

          <Reveal as='article' className='rounded-[12px] bg-paper p-6 sm:p-8 lg:col-span-5' delay={0.06}>
            <h3 className='font-display text-[28px] leading-none font-black tracking-[-0.02em] text-ink uppercase'>{frontend.title}</h3>
            <p className='mt-3 text-[15px] leading-relaxed text-muted'>{frontend.body}</p>
            <div className='mt-5'>
              <Tools tools={frontend.tools} />
            </div>
            <Tags tags={frontend.tags} className='mt-4 text-ink' />
          </Reveal>

          <Reveal as='article' className='rounded-[12px] bg-paper p-6 sm:p-8 lg:col-span-5' delay={0.1}>
            <h3 className='font-display text-[28px] leading-none font-black tracking-[-0.02em] text-ink uppercase'>{data.title}</h3>
            <p className='mt-3 text-[15px] leading-relaxed text-muted'>{data.body}</p>
            <div className='mt-5'>
              <Tools tools={data.tools} />
            </div>
            <Tags tags={data.tags} className='mt-4 text-ink' />
          </Reveal>

          <Reveal as='article' className='rounded-[12px] bg-accent p-6 text-[#171412] sm:p-8 lg:col-span-5'>
            <h3 className='font-display text-[28px] leading-none font-black tracking-[-0.02em] uppercase'>{infra.title}</h3>
            <p className='mt-3 text-[15px] leading-relaxed font-medium'>{infra.body}</p>
            <ul className='mt-5 space-y-3'>
              {infra.items.map(item => {
                const Icon = INFRA_ICONS[item.icon]
                return (
                  <li key={item.text} className='flex items-start gap-3 text-[15px] font-medium'>
                    <Icon aria-hidden className='mt-0.5 size-[18px] shrink-0' strokeWidth={2} />
                    {item.text}
                  </li>
                )
              })}
            </ul>
            <Tags tags={infra.tags} className='mt-6' />
          </Reveal>

          <Reveal as='article' className='rounded-[12px] border border-ink/15 p-6 sm:p-8 lg:col-span-7' delay={0.06}>
            <h3 className='font-display text-[28px] leading-none font-black tracking-[-0.02em] text-ink uppercase'>{tooling.title}</h3>
            <p className='mt-3 text-[15px] leading-relaxed text-muted'>{tooling.body}</p>
            <div className='mt-5 [&_li]:bg-paper'>
              <Tools tools={tooling.tools} />
            </div>
          </Reveal>

          <Reveal as='article' className='grid gap-6 rounded-[12px] bg-paper p-6 sm:p-8 lg:col-span-12 lg:grid-cols-12 lg:items-center'>
            <div className='lg:col-span-4'>
              <h3 className='font-display text-[28px] leading-none font-black tracking-[-0.02em] text-ink uppercase'>{ai.title}</h3>
              <p className='mt-3 text-[15px] leading-relaxed text-muted'>{ai.body}</p>
            </div>
            <div className='lg:col-span-8'>
              <Tools tools={ai.tools} size='lg' />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
