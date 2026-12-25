import { Braces, Database, PanelsTopLeft, Wrench } from 'lucide-react'
import { profile } from './profile'

export const education = {
  university: profile.university,
  program: profile.field,
  graduation: 'April 2027',
  recognition: "Dean’s List",
  year: '2025–2026',
  courses: ['Software quality', 'Operating systems', 'Algorithms', 'Embedded systems', 'Human-computer interaction'],
}

export const skillGroups = [
  { title: 'Languages', Icon: Braces, items: ['JavaScript', 'Java', 'C', 'SQL'] },
  { title: 'Frontend', Icon: PanelsTopLeft, items: ['React', 'Next.js', 'JavaFX', 'HTML', 'CSS'] },
  { title: 'Backend & databases', Icon: Database, items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Prisma'] },
  { title: 'Tools & testing', Icon: Wrench, items: ['Git', 'GitHub', 'Cypress', 'Vercel', 'Fusion 360'] },
]

export const experience = [
  {
    role: 'Co-founder',
    organization: profile.startup,
    description: 'I’m building a way for people to discover fashion brands they don’t know to search for. My work connects product decisions with the experience we build in React and Next.js.',
    project: 'cloots',
  },
  {
    role: 'Senior design team',
    organization: 'SpinSense',
    description: 'I work on the connection between hardware and mechanical design, using Fusion 360 to prototype a 3D-printable probe.',
    project: 'spinsense',
  },
  {
    role: 'Software project team',
    organization: 'UTrack',
    description: 'I collaborated on the learner experience, from one-time password verification to charts that track how learners feel. We used Cypress to test the application.',
    project: 'utrack',
  },
]
