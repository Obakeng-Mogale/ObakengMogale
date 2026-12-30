import { education, experience, projects, profile, skillGroups } from './data/portfolio'
import { SiteHeader } from './components/SiteHeader'
import './App.css'

function App() {
  return (
    <>
      <SiteHeader />
      <main className="page-width editorial-layout">
        <aside className="profile-rail" id="about">
          <p className="meta profile-location">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="profile-role">{profile.role}</p>
          <p className="profile-bio">{profile.bio}</p>
          <div className="profile-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </aside>

        <div className="editorial-stream">
          <section className="editorial-section" id="experience">
            <div className="section-heading">
              <p className="meta">Experience</p>
              <h2>Teaching & research</h2>
            </div>
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-row" key={`${item.organization}-${item.role}`}>
                  <p className="meta experience-date">{item.dates}</p>
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience-organization">{item.organization}</p>
                    <ul>
                      {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="editorial-section" id="projects">
            <div className="section-heading">
              <p className="meta">Selected work</p>
              <h2>Projects</h2>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.title}>
                  <p className="meta project-tags">{project.tags.join(' / ')}</p>
                  <div className="project-detail">
                    <h3>{project.title}</h3>
                    <p className="project-context">{project.context}</p>
                    <p className="project-role">
                      <span className="meta">Role</span> {project.role}
                    </p>
                    {project.links && (
                      <div className="project-links">
                        {project.links.map((link) => (
                          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="editorial-section" id="skills">
            <div className="section-heading">
              <p className="meta">Toolkit</p>
              <h2>Languages & tools</h2>
            </div>
            <div className="skill-list">
              {skillGroups.map((group) => (
                <div className="skill-row" key={group.category}>
                  <h3 className="meta">{group.category}</h3>
                  <p>{group.skills.join(' · ')}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="editorial-section" id="education">
            <div className="section-heading">
              <p className="meta">Education</p>
              <h2>Study</h2>
            </div>
            <div className="education-list">
              {education.map((item) => (
                <article className="education-row" key={item.institution}>
                  <p className="meta education-date">{item.dates}</p>
                  <div>
                    <h3>{item.institution}</h3>
                    <p className="education-qualification">{item.qualification}</p>
                    <p className="education-details">{item.details}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="editorial-section contact-section" id="contact">
            <div className="section-heading">
              <p className="meta">Contact</p>
              <h2>Get in touch</h2>
            </div>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} ↗</a>
            <div className="contact-links">
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </section>
        </div>
      </main>
      <footer className="page-width site-footer">
        <span>{profile.name}</span>
        <a href="#about">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
