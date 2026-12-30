import { profile } from '../data/portfolio'

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${profile.name} home`}>
        <span className="brand-mark" aria-hidden="true">OM</span>
        <span>{profile.name}</span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Work</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}
