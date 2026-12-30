import { education, experience, projects, profile, skillGroups } from './data/portfolio'
import { ProjectSlider } from './components/ProjectSlider'
import { SiteHeader } from './components/SiteHeader'
import './App.css'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <h1>
              <span>{profile.name}.</span>
              <br />
              I build systems
              <br />
              and ML software.
            </h1>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my projects <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-photo-placeholder" aria-hidden="true">
            <span>OM</span>
            <span>PORTRAIT</span>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="page-width about-layout">
            <p className="section-index">ABOUT</p>
            <div>
              <h2>Systems, data, and useful software.</h2>
              <p>
                I study Computer Science at Stellenbosch University and build software
                across systems programming, machine learning, and generative music.
              </p>
            </div>
          </div>
        </section>

        <section className="experience-section page-width" id="experience">
          <div className="section-heading">
            <div>
              <p className="section-index">EXPERIENCE</p>
              <h2>Where I’ve contributed</h2>
            </div>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" key={`${item.organization}-${item.role}`}>
                <div className="experience-meta">
                  <p className="experience-dates">{item.dates}</p>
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
              <p className="section-index">SELECTED WORK</p>
              <h2>Projects</h2>
            </div>
          </div>
          <ProjectSlider projects={projects} />
        </section>

        <section className="skills-section">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="section-index">TOOLKIT</p>
                <h2>Skills</h2>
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
              <p className="section-index">EDUCATION</p>
              <h2>What I’m learning</h2>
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
            <p className="section-index">CONTACT</p>
            <h2>Let’s build something useful.</h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              Email me: {profile.email} <span aria-hidden="true">↗</span>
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
