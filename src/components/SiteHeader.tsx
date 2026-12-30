import { profile } from '../data/portfolio'

export function SiteHeader() {
  return (
    <header className="site-header page-width">
      <a className="brand" href="#about">
        {profile.name}
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#projects">Work</a>
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}
