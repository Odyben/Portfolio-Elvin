import { GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ABOUT } from '@/data/content'

/**
 * The long read: one statement set large, the story beside it, and the two qualifications as sheets of paper laid
 * on the desk at slightly different angles, the way the hero's letter rests.
 */
export function About() {
  return (
    <section id='about' className='py-16 sm:py-24'>
      <div className='wrap'>
        <Reveal>
          <h2 className='max-w-[22ch] font-sans text-[clamp(32px,4.6vw,68px)] leading-[1.04] font-medium tracking-[-0.025em] text-ink'>
            {ABOUT.lead} <span className='text-muted'>{ABOUT.leadTail}</span>
          </h2>
          <hr className='mt-10 h-0.5 w-14 border-0 bg-accent' />
        </Reveal>

        <div className='mt-12 grid gap-14 lg:grid-cols-12 lg:gap-x-12'>
          <Reveal className='space-y-5 text-[17px] leading-[1.7] text-ink lg:col-span-6 [&>p]:max-w-[62ch]' delay={0.05}>
            {ABOUT.body.map(paragraph => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <div className='lg:col-span-5 lg:col-start-8'>
            <h3 className='font-display text-[28px] leading-none font-black tracking-[-0.02em] text-ink uppercase'>Education</h3>
            <div className='mt-6 space-y-5'>
              {ABOUT.education.map((edu, index) => (
                <Reveal
                  key={edu.title}
                  as='article'
                  delay={index * 0.08}
                  className={
                    index === 0
                      ? 'rotate-[-1.2deg] rounded-[4px] bg-[#fbf9f5] p-6 text-[#171412] shadow-[0_18px_40px_-18px_rgb(23_20_18/0.45)]'
                      : 'rotate-[0.8deg] rounded-[4px] bg-[#fbf9f5] p-6 text-[#171412] shadow-[0_18px_40px_-18px_rgb(23_20_18/0.45)]'
                  }
                >
                  <h4 className='text-[18px] leading-snug font-semibold'>{edu.title}</h4>
                  <p className='mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12.5px] text-[#69635e]'>
                    <time dateTime={edu.iso}>{edu.when}</time>
                    <span>{edu.where}</span>
                  </p>
                  <p className='mt-4 font-display text-[40px] leading-none font-black tracking-[-0.02em] text-[#ff4829]'>
                    {edu.cgpa.replace(' CGPA', '')}
                    <span className='ml-2 font-mono text-[12px] font-normal tracking-normal text-[#69635e]'>CGPA</span>
                  </p>
                  {edu.dean && (
                    <p className='mt-3 inline-flex items-center gap-2 text-[14px] font-medium'>
                      <GraduationCap aria-hidden className='size-4 text-[#c22e0e]' strokeWidth={1.75} />
                      {edu.dean}
                    </p>
                  )}
                </Reveal>
              ))}
            </div>

            <h3 className='mt-14 font-display text-[28px] leading-none font-black tracking-[-0.02em] text-ink uppercase'>Languages</h3>
            <dl className='mt-6 grid grid-cols-3 border-t-2 border-ink'>
              {ABOUT.languages.map(language => (
                <div key={language.name} className='flex flex-col gap-1 pt-4'>
                  <dt className='font-display text-[clamp(22px,2.4vw,32px)] leading-none font-black tracking-[-0.02em] text-ink uppercase'>
                    {language.name}
                  </dt>
                  <dd className='text-[14px] text-muted'>{language.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
