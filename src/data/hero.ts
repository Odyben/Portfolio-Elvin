import type { EliasProps } from '@/components/ui/elias-author-hero'
import { CV, EMAIL, GITHUB } from './content'

/**
 * The cut-out portrait, cut from Ben.png (its "transparent" background is a checkerboard painted into the pixels,
 * so it was matted like any photo). To hide it, drop `portrait` from HERO and the image preload in index.html; the
 * hero then lays out without a figure.
 */
export const PORTRAIT = {
  src: '/ben-cutout.webp',
  width: 1055,
  height: 1372,
  alt: 'Elvin Harrizon in a black graduation robe, hands clasped, looking to his right'
}

/**
 * The hero's content for the Elias block. The book card shows the projects as hardcovers (title on the cover,
 * the role and the brief on the first page), and the letter holds four promises taken from the work history.
 */
export const HERO: Omit<EliasProps, 'children'> = {
  brand: { name: 'Elvin', href: '#top' },
  navLinks: {
    left: [
      { label: 'Work', href: '#work' },
      { label: 'Experience', href: '#experience' }
    ],
    right: [
      { label: 'About', href: '#about' },
      { label: 'Gallery', href: '#gallery' }
    ]
  },
  navCta: { label: 'Contact', href: '#contact' },
  navStatus: { label: 'Open to IT roles', detail: 'Sarawak' },
  name: { first: 'Elvin', last: 'Harrizon' },
  // HARRIZON is two letters longer than the original's last name, so its line is set smaller to span the same width
  nameFit: { first: 302, last: 180, firstNarrow: 33.2, lastNarrow: 18.1 },
  // On the wide composition he stands right of the intro; on a phone, on the right of the paper looking across the name
  portraitAnchor: 878,
  portraitNarrowSide: 'right',
  portraitMinHeight: 480,
  portrait: PORTRAIT,
  intro: {
    roles: ['Developer', 'IT Support'],
    headline: ['Web systems for', 'hospitals, schools', 'and enterprise teams.'],
    description: 'I build them in Laravel and Flask, and keep the networks behind them running.'
  },
  books: [
    {
      label: 'Latest build',
      title: 'Vendor Management System',
      coverLines: ['Vendor', 'system'],
      topics: ['Python', 'Flask', 'JS'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
      chapter: 'Full SDLC',
      chapterTitle: 'Sarawak Energy',
      text: 'Reads vendor PDFs, extracts the data automatically and turns it into presentation reports.'
    },
    {
      label: 'Healthcare',
      title: 'Intranet Hospital Serian',
      coverLines: ['Intra-', 'net'],
      topics: ['Laravel', 'MySQL'],
      art: 'lamp',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
      chapter: 'Fullstack',
      chapterTitle: 'Hospital Serian',
      text: 'One portal for staff: announcements, policy documents, KKM forms and a staff directory.'
    },
    {
      label: 'Gold award',
      title: 'Optical World',
      coverLines: ['Optical', 'world'],
      topics: ['PHP', 'Node.js', 'AR'],
      art: 'sunrise',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
      chapter: 'Fullstack',
      chapterTitle: 'Gold award',
      text: 'A web and mobile store where customers try frames on virtually.'
    },
    {
      label: 'Education',
      title: 'SK Bendang Siam Web System',
      coverLines: ['School', 'system'],
      topics: ['PHP', 'MySQL'],
      art: 'path',
      colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
      chapter: 'Backend',
      chapterTitle: 'SK Bendang Siam',
      text: 'An information hub, a student result portal and an admin dashboard. I built the backend.'
    },
    {
      label: 'Learning app',
      title: 'Cell Canvas Learning Lab',
      coverLines: ['Cell', 'canvas'],
      topics: ['PHP', 'JS', 'Tailwind'],
      art: 'cells',
      colors: { cover: '#f3e6b8', type: '#171412', spine: '#e8c35a' },
      chapter: 'Co-innovator',
      chapterTitle: 'Two polytechnics',
      text: 'A financial planner for entrepreneurs that exports the finished plan to PDF or JPG.'
    }
  ],
  bookCard: { href: '#work', open: 'Open', close: 'Close and show the next project', folio: '1' },
  letter: {
    eyebrow: 'A note to the next team',
    greeting: 'Dear next team,',
    stamp: 'Seal & send',
    postmark: 'Sarawak',
    seal: 'E',
    sealing: 'Sealed for the next team',
    messages: [
      'I will take your system from requirements to deployment, then keep it running.',
      'I will look after the network and the server room behind it.',
      'I will explain every fix in plain language.',
      'I will back up the data before anyone has to ask.'
    ],
    counter: 'Note'
  },
  socialLinks: [
    { label: 'GitHub', href: GITHUB },
    { label: 'Email', href: `mailto:${EMAIL}` },
    { label: 'Download CV', href: CV }
  ],
  motion: { cursor: { readLabel: 'Open' } },
  // The display face is preloaded, so the splash need not wait long for it, and it opens a little sooner
  splash: { fontTimeout: 0.8, openAt: 1.15 }
}
