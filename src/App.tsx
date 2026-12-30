import { focusAreas, profile, projects } from './data/portfolio'
import { ProjectCarousel } from './components/ProjectCarousel'
import { SiteHeader } from './components/SiteHeader'
import './App.css'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero page-width" id="about" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Engineering from first principles.</h1>
            <p className="hero-lead" id="education">{profile.bio}</p>
            <div className="hero-actions">
              <a className="action action-primary" href="#projects">See selected work</a>
              <a className="action action-secondary" href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </div>
          <figure className="hero-portrait">
            <img
              alt="Portrait of Obakeng Mogale wearing a white suit"
              decoding="async"
              fetchPriority="high"
              height={800}
              src={`${import.meta.env.BASE_URL}personalimg.jpeg`}
              width={800}
            />
          </figure>
        </section>

        <section className="work-section page-width" id="projects" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Tokenization, compilers, and architecture.</h2>
          </div>
          <ProjectCarousel projects={projects} />
        </section>

        <section className="approach-band" id="approach" aria-labelledby="approach-title">
          <div className="page-width approach-layout">
            <div className="approach-copy">
              <h2 id="approach-title">Code, systems, and proof.</h2>
              <p>
                I work from the mechanism outward, across low-level software, machine learning,
                and formal methods.
              </p>
            </div>
            <dl className="focus-list" id="skills">
              {focusAreas.map((area) => (
                <div className="focus-row" key={area.label}>
                  <dt>{area.label}</dt>
                  <dd>{area.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="page-width footer-content">
          <div className="footer-contact">
            <h2>Get in touch.</h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <p>{profile.location}</p>
          </div>
          <div className="footer-links">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="#about">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
