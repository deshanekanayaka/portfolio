import Hero from '../components/Hero'
import ProjectsSection from '../components/ProjectsSection'
import WorkSection from '../components/WorkSection'
import EducationSection from '../components/EducationSection'
import ContactSection from '../components/ContactSection'
import { Helmet } from 'react-helmet-async'

interface Props {
  theme: string
  onToggleTheme: () => void
}

export default function Home({ theme, onToggleTheme }: Props) {
  return (
    <>
      <Helmet>
        <title>Tharidu Ekanayaka | Software Engineer, London</title>
        <meta name="description" content="Software engineer in London. First Class CS graduate (Westminster) building backend, full-stack and AI systems." />
      </Helmet>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="frame">
        <div className="rule-top" aria-hidden="true" />
        <Hero theme={theme} onToggleTheme={onToggleTheme} />
        <main id="main" tabIndex={-1}>
          <WorkSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>
      </div>
    </>
  )
}
