import { Briefcase, MapPin, Mail, Linkedin, Github, FileDown, Moon, Sun } from 'lucide-react'
import ContributionGraph from './ContributionGraph'

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/thariduekanayaka/' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/deshanekanayaka' },
  { icon: Mail, label: 'Email', href: 'mailto:deshan.ekan@gmail.com' },
  { icon: FileDown, label: 'Download CV', href: '/Tharidu_Ekanayaka_CV.pdf', download: true },
]

interface Props {
  theme: string
  onToggleTheme: () => void
}

export default function Hero({ theme, onToggleTheme }: Props) {
  return (
    <header className="band hero">
      <button
        type="button"
        className="icon-box hero-toggle"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        aria-pressed={theme === 'dark'}
      >
        {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
      </button>

      <div className="hero-bg" aria-hidden="true">
        <ContributionGraph />
      </div>

      <div className="hero-content">
        <div className="profile-top rise">
          <div className="who">
            <div className="avatar">
              <img
                src="/photo.webp"
                alt="Tharidu Ekanayaka"
                width={640}
                height={641}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div>
              <h1>Tharidu Ekanayaka</h1>
              <div className="summary">Software engineer. Full-stack, AI Engineering and Machine Learning.</div>
            </div>
          </div>
        </div>

        <div className="facts rise rise-2">
          <div><span className="icon-box" aria-hidden="true"><Briefcase size={14} /></span> Software Engineer at Faber Motors</div>
          <div><span className="icon-box" aria-hidden="true"><MapPin size={14} /></span> London, United Kingdom</div>
          <a href="mailto:deshan.ekan@gmail.com"><span className="icon-box" aria-hidden="true"><Mail size={14} /></span> deshan.ekan@gmail.com</a>
        </div>

        <nav className="socials rise rise-3" aria-label="Profiles and CV">
          {socials.map(({ icon: Icon, label, href, download }) => (
            <a
              key={label}
              className="social"
              href={href}
              download={download}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <Icon size={15} aria-hidden="true" /> {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
