type Role = {
  id: string
  company: string
  href?: string
  logo?: string
  initials: string
  role: string
  start: string
  startLabel: string
  endLabel: string
  location: string
  bullets: string[]
}

const roles: Role[] = [
  {
    id: 'faber-motors',
    company: 'Faber Motors',
    initials: 'FM',
    role: 'Software Engineer',
    start: '2026-12',
    startLabel: 'Dec 2026',
    endLabel: 'Present',
    location: 'London Area, United Kingdom · Hybrid',
    bullets: [
      'Sole developer on the internal operations system staff use to track weekly rent, chase missed payments and handle driving fines for a Tesla and eBike rental fleet.',
      'Redesigned and shipped the payments and contracts pages for non-technical staff, writing tests for the existing behaviour first.',
    ],
  },
  {
    id: 'ferro-maps',
    company: 'Ferro Maps',
    href: 'https://www.ferromaps.com/',
    logo: '/ferro-maps-bird.webp',
    initials: 'FM',
    role: 'Founding Contributor',
    start: '2026-10',
    startLabel: 'Oct 2026',
    endLabel: 'Present',
    location: 'London Area, United Kingdom · Hybrid',
    bullets: [
      'Built a Python data pipeline that matches parking records against open map data and writes back only through a dry run, an undo and a read-back check.',
      'Cut paid AI usage by sending most records through deterministic code, routing each one to the cheapest research step.',
    ],
  },
  {
    id: 'hackerrank',
    company: 'HackerRank',
    href: 'https://www.hackerrank.com/',
    initials: 'HR',
    role: 'Freelance AI Contributor',
    start: '2026-09',
    startLabel: 'Sep 2026',
    endLabel: 'Dec 2026',
    location: 'Remote · Freelance',
    bullets: [
      "Contributor in HackerRank's invite-only Earn programme, taking on agent building and RL Gym training tasks for AI model development.",
    ],
  },
]

export default function WorkSection() {
  return (
    <section id="work" >
      <div className="page-container">
        <h2 style={{
          fontSize: 36, fontWeight: 700, color: 'var(--text-bold)',
          letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 24,
        }}>work.</h2>

        <div className="work-list">
          {roles.map(r => (
            <article key={r.id} className="work-card" aria-labelledby={`${r.id}-title`}>
              <div className="work-logo-column" aria-hidden="true">
                <div className="work-logo">
                  {r.logo
                    ? <img src={r.logo} alt="" width={48} height={48} />
                    : <span className="work-initials">{r.initials}</span>}
                </div>
              </div>
              <div className="work-details">
                <h3 id={`${r.id}-title`} className="work-company">
                  {r.href
                    ? <a href={r.href} target="_blank" rel="noopener noreferrer">{r.company}</a>
                    : r.company}
                </h3>
                <div className="work-role-row">
                  <p className="work-role">{r.role}</p>
                  <p className="work-dates">
                    <time dateTime={r.start}>{r.startLabel}</time> – {r.endLabel}
                  </p>
                </div>
                <p className="work-location">{r.location}</p>
                <ul className="work-bullets">
                  {r.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .work-list { display: flex; flex-direction: column; gap: 16px; }
        .work-card {
          display: grid;
          grid-template-columns: 100px minmax(0, 1fr);
          border: 1px solid var(--border);
          border-radius: 20px;
          background: var(--surface);
          overflow: hidden;
        }
        .work-logo-column { display: flex; justify-content: center; padding-top: 24px; }
        .work-logo {
          width: 80px; height: 64px; border-radius: 12px; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--border);
        }
        .work-logo img { width: 48px; height: 48px; object-fit: contain; }
        .work-initials {
          font-size: 20px; font-weight: 600; letter-spacing: 0.02em;
          color: var(--text-muted);
        }
        .work-details { padding: 24px 24px 24px 0; min-width: 0; }
        .work-company { font-size: 22px; font-weight: 600; line-height: 1.3; color: var(--text-bold); margin-bottom: 8px; }
        .work-company a:hover { color: var(--accent-text); }
        .work-role-row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; }
        .work-role { font-size: 18px; line-height: 1.6; color: var(--text-muted); }
        .work-dates { font-size: 16px; line-height: 1.6; color: var(--text-muted); white-space: nowrap; }
        .work-location { margin-top: 8px; font-size: 16px; line-height: 1.6; color: var(--text-muted); }
        .work-bullets { margin: 12px 0 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; }
        .work-bullets li { font-size: 16px; line-height: 1.6; color: var(--text-muted); }
        @media (max-width: 640px) {
          .work-card { grid-template-columns: 76px minmax(0, 1fr); border-radius: 16px; }
          .work-logo-column { padding-top: 24px; }
          .work-logo { width: 56px; height: 48px; border-radius: 10px; }
          .work-logo img { width: 36px; height: 36px; }
          .work-initials { font-size: 16px; }
          .work-details { padding: 24px 20px 24px 0; }
          .work-company { font-size: 21px; }
          .work-role-row { flex-direction: column; gap: 4px; }
          .work-role { font-size: 16px; }
          .work-dates, .work-location { font-size: 14px; }
          .work-bullets { margin-top: 10px; padding-left: 18px; gap: 5px; }
          .work-bullets li { font-size: 14px; }
        }
      `}</style>
    </section>
  )
}
