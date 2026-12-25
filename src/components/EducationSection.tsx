import { GraduationCap } from 'lucide-react'
import Section from './Section'
import TechChip from './TechChip'

const stack = ['Python', 'Java', 'React', 'Algorithms', 'Databases', 'Software Engineering']

export default function EducationSection() {
  return (
    <Section id="education" title="Education">
      <div className="org">
        <div className="org-head">
          <h3>University of Westminster</h3>
          <span className="org-where">London</span>
        </div>
        <div className="role">
          <div className="role-head">
            <span className="icon-box" aria-hidden="true"><GraduationCap size={14} /></span>
            <span className="role-title">BSc Hons Computer Science, First Class</span>
          </div>
          <div className="role-body">
            <div className="role-meta">
              <span>Sep 2023 – Jun 2026</span>
              <span>Bachelor&apos;s degree</span>
            </div>
            <div className="chips">
              {stack.map(t => <TechChip key={t} label={t} />)}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
