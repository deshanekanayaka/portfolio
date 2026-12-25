import Section from './Section'
import TechChip from './TechChip'

type Project = {
  title: string
  lead: string
  stack: string[]
  demo: string
  github: string
}

const projects: Project[] = [
  {
    title: 'Diacify',
    lead: 'Clinical dashboard that ranks diabetic patients by urgency, so the highest-risk cases surface first.',
    stack: ['React 19', 'Express', 'Supabase', 'Postgres', 'scikit-learn'],
    demo: 'https://diacify.vercel.app/',
    github: 'https://github.com/deshanekanayaka/diacify',
  },
  {
    title: 'ClaimLens',
    lead: 'LLM pipeline that reads a damage claim, inspects the photos and rules on whether the story matches the evidence.',
    stack: ['Next.js 15', 'FastAPI', 'Python', 'Anthropic SDK', 'SQLite'],
    demo: 'https://claimlens-navy.vercel.app/',
    github: 'https://github.com/deshanekanayaka/claimlens',
  },
  {
    title: 'Squad Health Check',
    lead: 'Django app delivered to a SKY Engineering client in a 12-week sprint, with role-based dashboards for four user tiers.',
    stack: ['Django 5', 'Python', 'Bootstrap 5', 'SQLite'],
    demo: 'https://web-production-8ef73.up.railway.app/login/',
    github: 'https://github.com/deshanekanayaka/Software-Development-Group-Project',
  },
  {
    title: 'Health Centre API',
    lead: 'Spring Boot staff-management API with a typed exception hierarchy, DTO contracts and a React client.',
    stack: ['Spring Boot 3.2', 'PostgreSQL', 'JUnit 5', 'React 18'],
    demo: 'https://health-centre-application.vercel.app/',
    github: 'https://github.com/deshanekanayaka/HealthCentreApplication',
  },
  {
    title: 'Yurjinia',
    lead: 'Jira-style project tracker with a Kanban board, per-project tickets and TanStack Query for server state.',
    stack: ['React 19', 'TypeScript', 'TanStack Router', 'Zustand', 'Clerk'],
    demo: 'https://yurjinia-frontend.vercel.app/',
    github: 'https://github.com/deshanekanayaka/Yurjinia-Frontend',
  },
  {
    title: 'Potions Guide',
    lead: 'React client over the Potter DB API, where debounced search cut calls by 70% and response time to under 200ms.',
    stack: ['React', 'TypeScript', 'Vite'],
    demo: 'https://potions-guide.vercel.app',
    github: 'https://github.com/deshanekanayaka/Potions-Guide',
  },
]

export default function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <div className="list list-split">
        {projects.map(p => (
          <article key={p.title} className="item">
            <div className="item-head">
              <h3>
                <a href={p.demo} target="_blank" rel="noopener noreferrer">{p.title}</a>
              </h3>
            </div>
            <p>{p.lead}</p>
            <div className="chips">
              {p.stack.map(t => <TechChip key={t} label={t} />)}
            </div>
            <div className="links">
              <a href={p.demo} target="_blank" rel="noopener noreferrer">Live site</a>
              <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
