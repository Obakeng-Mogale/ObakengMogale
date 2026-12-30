import { projects, profile } from './data/portfolio'
import { ProjectCard } from './components/ProjectCard'
import { SiteHeader } from './components/SiteHeader'
import './App.css'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow">PERSONAL WEBSITE · {profile.role}</p>
            <h1>
              Hello, I’m <span>{profile.name}.</span>
              <br />
              I make things for the web.
            </h1>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href={profile.githubUrl} target="_blank" rel="noreferrer">
                Find me on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-sun" />
            <div className="art-card">
              <span className="art-card-label">CURRENTLY</span>
              <span className="art-card-title">Learning<br />by building.</span>
              <span className="art-card-mark">✳</span>
            </div>
            <span className="art-orbit art-orbit-one" />
            <span className="art-orbit art-orbit-two" />
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="page-width about-layout">
            <p className="section-index">01 / ABOUT</p>
            <div>
              <h2>A little about me</h2>
              <p>
                I enjoy solving problems, learning new tools, and making thoughtful
                digital experiences. This is my corner of the internet to share the
                projects and ideas I’m exploring.
              </p>
            </div>
          </div>
        </section>

        <section className="projects-section page-width" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-index">02 / SELECTED WORK</p>
              <h2>Things I’ve made</h2>
            </div>
            <p className="section-note">A collection of projects, experiments, and ideas.</p>
          </div>
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty-projects">
              <span aria-hidden="true">✳</span>
              <p>Your projects will show up here.</p>
              <p>
                Add them in <code>src/data/portfolio.ts</code> when you’re ready.
              </p>
            </div>
          )}
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-content">
            <p className="section-index">03 / GET IN TOUCH</p>
            <h2>Have something in mind?</h2>
            <p>I’m always happy to connect and hear what you’re working on.</p>
            <a className="button button-light" href={profile.githubUrl} target="_blank" rel="noreferrer">
              Say hello on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="page-width site-footer">
        <a className="footer-name" href="#home">{profile.name}</a>
        <p>Designed and built with React.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
