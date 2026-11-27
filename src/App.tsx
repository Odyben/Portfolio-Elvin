import { domAnimation, LazyMotion } from 'motion/react'
import Elias from '@/components/ui/elias-author-hero'
import { SiteNav } from '@/components/sections/site-nav'
import { Record } from '@/components/sections/record'
import { Work } from '@/components/sections/work'
import { Experience } from '@/components/sections/experience'
import { Skills } from '@/components/sections/skills'
import { Awards } from '@/components/sections/awards'
import { About } from '@/components/sections/about'
import { Gallery } from '@/components/sections/gallery'
import { Contact } from '@/components/sections/contact'
import { Toast } from '@/components/toast'
import { HERO } from '@/data/hero'

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <a
        href='#work'
        className='fixed top-3 left-3 z-[70] -translate-y-20 rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-page focus:translate-y-0'
      >
        Skip to work
      </a>
      <SiteNav />
      <Elias {...HERO}>
        <Record />
        <Work />
        <Experience />
        <Skills />
        <Awards />
        <About />
        <Gallery />
        <Contact />
      </Elias>
      <Toast />
    </LazyMotion>
  )
}
