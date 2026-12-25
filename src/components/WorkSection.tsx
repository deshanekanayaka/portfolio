import { Code2, Map } from 'lucide-react'
import Section from './Section'
import TechChip from './TechChip'

type Role = {
  id: string
  company: string
  href?: string
  location: string
  current: boolean
  icon: typeof Code2
  role: string
  type: string
  start: string
  end?: string
  bullets: string[]
  stack: string[]
}

const roles: Role[] = [
  {
    id: 'faber-motors',
    company: 'Faber Motors',
    location: 'London (Hybrid)',
    current: true,
    icon: Code2,
    role: 'Software Engineer',
    type: 'Contract',
    start: '2026-12',
    bullets: [
      'Sole developer on the internal operations system staff use every day.',
      'Track weekly rent, chase missed payments and handle driving fines across a Tesla and eBike fleet.',
      'Rebuilt the payments and contracts pages for non-technical staff.',
      'Wrote tests for the existing behaviour before changing it.',
    ],
    stack: ['TypeScript', 'Next.js', 'Node.js', 'Postgres', 'Tailwind CSS'],
  },
  {
    id: 'ferro-maps',
    company: 'Ferro Maps',
    href: 'https://www.ferromaps.com/',
    location: 'London (Hybrid)',
    current: true,
    icon: Map,
    role: 'Founding Contributor',
    type: 'Contract',
    start: '2026-10',
    bullets: [
      'Built the Python pipeline that matches parking records against open map data.',
      'Every write goes through a dry run, an undo and a read-back check.',
      'Cut paid AI usage by routing most records through deterministic code first.',
    ],
    stack: ['Python', 'PostGIS', 'OpenStreetMap', 'LLM routing'],
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const stamp = (d: string) => {
  const [y, m] = d.split('-')
  return `${MONTHS[Number(m) - 1]} ${y}`
}

function RoleBlock({ r }: { r: Role }) {
  const Icon = r.icon
  return (
    <div className="role">
      <div className="role-head">
        <span className="icon-box" aria-hidden="true"><Icon size={14} /></span>
        <span className="role-title">{r.role}</span>
      </div>
      <div className="role-body">
        <div className="role-meta">
          <span>{r.type}</span>
          <span>{stamp(r.start)} – {r.end ? stamp(r.end) : 'Present'}</span>
        </div>
        <ul className="role-points">
          {r.bullets.map(b => <li key={b}>{b}</li>)}
        </ul>
        <div className="chips">
          {r.stack.map(t => <TechChip key={t} label={t} />)}
        </div>
      </div>
    </div>
  )
}

export default function WorkSection() {
  return (
    <Section id="experience" title="Experience">
      <div className="orgs">
        {roles.map(r => (
          <article key={r.id} className="org">
            <div className="org-head">
              <h3>
                {r.href
                  ? <a href={r.href} target="_blank" rel="noopener noreferrer">{r.company}</a>
                  : r.company}
              </h3>
              <span className="org-where">{r.location}</span>
            </div>
            <RoleBlock r={r} />
          </article>
        ))}
      </div>
    </Section>
  )
}
