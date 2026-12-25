import { useState } from 'react'
import { Briefcase, Hammer, MessageCircle, ArrowLeft, Mail } from 'lucide-react'
import Section from './Section'

type Topic = { id: string; icon: typeof Mail; label: string; subject: string }

const topics: Topic[] = [
  { id: 'role', icon: Briefcase, label: 'A role', subject: 'Role enquiry' },
  { id: 'project', icon: Hammer, label: 'A project', subject: 'Project enquiry' },
  { id: 'other', icon: MessageCircle, label: 'Something else', subject: 'Hello' },
]

const EMAIL = 'deshan.ekan@gmail.com'

export default function ContactSection() {
  const [picked, setPicked] = useState<Topic | null>(null)

  return (
    <Section id="contact" title="Get in touch">
      {!picked ? (
        <div className="steps">
          <p className="step-q">What is it about?</p>
          <div className="choices">
            {topics.map(t => (
              <button key={t.id} type="button" className="choice" onClick={() => setPicked(t)}>
                <t.icon aria-hidden="true" /> {t.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="steps" aria-live="polite">
          <button type="button" className="back" onClick={() => setPicked(null)}>
            <ArrowLeft size={13} /> {picked.label}
          </button>
          <div className="choices">
            <a className="choice is-primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent(picked.subject)}`}>
              <Mail aria-hidden="true" /> {EMAIL}
            </a>
          </div>
          <p className="aside">
            Prefer LinkedIn?{' '}
            <a href="https://www.linkedin.com/in/thariduekanayaka/" target="_blank" rel="noopener noreferrer">
              Message me there
            </a>
            .
          </p>
        </div>
      )}
    </Section>
  )
}
