import { useEffect, useState } from 'react'

type Day = { date: string; count: number; level: number }

const USER = 'deshanekanayaka'
const CELL = 11
const GAP = 3

// Faint backdrop for the profile band. If GitHub's data is unreachable the
// component renders nothing, so the header still looks finished.
export default function ContributionGraph() {
  const [days, setDays] = useState<Day[] | null>(null)

  useEffect(() => {
    let live = true
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(d => { if (live) setDays(d.contributions as Day[]) })
      .catch(() => {})
    return () => { live = false }
  }, [])

  if (!days) return null

  const first = new Date(days[0].date)
  const offset = first.getDay()
  const weeks = Math.ceil((days.length + offset) / 7)

  return (
    <svg
      className="contrib"
      aria-hidden="true"
      width={weeks * (CELL + GAP)}
      height={7 * (CELL + GAP)}
      viewBox={`0 0 ${weeks * (CELL + GAP)} ${7 * (CELL + GAP)}`}
    >
      {days.map((d, i) => {
        const n = i + offset
        return (
          <rect
            key={d.date}
            x={Math.floor(n / 7) * (CELL + GAP)}
            y={(n % 7) * (CELL + GAP)}
            width={CELL}
            height={CELL}
            rx={2}
            className={`contrib-l${d.level}`}
          />
        )
      })}
    </svg>
  )
}
