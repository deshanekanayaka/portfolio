import {
  siTypescript, siJavascript, siNextdotjs, siNodedotjs, siPostgresql, siTailwindcss,
  siPython, siOpenstreetmap, siReact, siExpress, siSupabase, siScikitlearn, siFastapi,
  siAnthropic, siSqlite, siDjango, siBootstrap, siSpringboot, siJunit5, siClerk, siVite,
  siOpenjdk, siReactrouter, siReactquery, siVercel, siGithub, siHtml5, siCss,
} from 'simple-icons'

type Icon = { path: string }

// Labels carry version numbers; the icon is chosen from the product name alone.
const icons: Record<string, Icon> = {
  typescript: siTypescript,
  javascript: siJavascript,
  'next.js': siNextdotjs,
  'node.js': siNodedotjs,
  postgres: siPostgresql,
  postgresql: siPostgresql,
  postgis: siPostgresql,
  'tailwind css': siTailwindcss,
  python: siPython,
  openstreetmap: siOpenstreetmap,
  react: siReact,
  express: siExpress,
  supabase: siSupabase,
  'scikit-learn': siScikitlearn,
  fastapi: siFastapi,
  'anthropic sdk': siAnthropic,
  sqlite: siSqlite,
  django: siDjango,
  bootstrap: siBootstrap,
  'spring boot': siSpringboot,
  junit: siJunit5,
  clerk: siClerk,
  vite: siVite,
  java: siOpenjdk,
  'tanstack router': siReactrouter,
  'tanstack query': siReactquery,
  vercel: siVercel,
  github: siGithub,
  html: siHtml5,
  css: siCss,
}

const strip = (label: string) => label.replace(/\s+v?\d[\d.]*$/, '').toLowerCase()

export default function TechChip({ label }: { label: string }) {
  const icon = icons[strip(label)]
  return (
    <span className="chip">
      {icon && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="chip-icon">
          <path d={icon.path} fill="currentColor" />
        </svg>
      )}
      {label}
    </span>
  )
}
