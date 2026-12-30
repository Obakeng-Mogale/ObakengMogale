import { education, experience, projects, profile, skillGroups } from './data/portfolio'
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
            <p className="eyebrow">{profile.location} · {profile.role}</p>
            <h1>
              Hello, I’m <span>Obakeng.</span>
              <br />
              I build software from first principles.
            </h1>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                Connect on LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-sun" />
            <div className="art-card">
              <span className="art-card-label">AREAS OF INTEREST</span>
              <span className="art-card-title">Systems.<br />Data.<br />Curiosity.</span>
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
              <h2>Curious about how things work</h2>
              <p>
                I’m a final-year Computer Science student at Stellenbosch University,
                specializing in Data Science and systems-level programming. I’m
                interested in the ideas beneath the interfaces: architecture,
                compilers, concurrency, and the models that help computers learn.
                Outside my own projects, I enjoy teaching and helping others build
                confidence with technical subjects.
              </p>
            </div>
          </div>
        </section>

        <section className="experience-section page-width" id="experience">
          <div className="section-heading">
            <div>
              <p className="section-index">02 / EXPERIENCE</p>
              <h2>Where I’ve contributed</h2>
            </div>
            <p className="section-note">Teaching, research, and helping people learn.</p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" key={`${item.organization}-${item.role}`}>
                <div className="experience-meta">
                  <p className="experience-dates">{item.dates}</p>
                  <p className="experience-location">{item.location}</p>
                </div>
                <div className="experience-details">
                  <p className="experience-organization">{item.organization}</p>
                  <h3>{item.role}</h3>
                  <ul>
                    {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section page-width" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-index">03 / SELECTED WORK</p>
              <h2>Projects & experiments</h2>
            </div>
            <p className="section-note">From low-level languages to machine learning prototypes.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section className="skills-section">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="section-index">04 / TOOLKIT</p>
                <h2>Skills & interests</h2>
              </div>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section page-width" id="education">
          <div className="section-heading">
            <div>
              <p className="section-index">05 / EDUCATION</p>
              <h2>Learning foundations</h2>
            </div>
          </div>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.institution}>
                <div>
                  <h3>{item.institution}</h3>
                  <p className="education-qualification">{item.qualification}</p>
                  <p className="education-details">{item.details}</p>
                </div>
                <p className="education-dates">{item.dates}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-content">
            <p className="section-index">06 / GET IN TOUCH</p>
            <h2>Let’s talk about what you’re building.</h2>
            <p>For opportunities, collaboration, or a good technical conversation, feel free to reach out.</p>
            <a className="button button-light" href={`mailto:${profile.email}`}>
              {profile.email} <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-links">
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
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
