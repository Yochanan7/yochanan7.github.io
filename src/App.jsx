import { useEffect, useRef, useState } from 'react'
import profile from './assets/profile.png'
import './App.css'

const githubUrl = 'https://github.com/Yochanan7'
const panelIds = ['home', 'projects', 'about']
const panelNames = ['Home', 'Projects', 'About']
const projects = [
  {
    id: 'daiko-dokan',
    type: '01 / Web & mobile app',
    title: 'Daiko Dokan',
    description:
      'A project for local shops to record sales, track inventory, and review sales summaries that help shop owners understand how business is doing.',
    technologies: ['React', 'Django', 'MySQL', 'Flutter'],
    screenshots: [
      'Daiko Dokan project screenshot placeholder',
      'Daiko Dokan project screenshot placeholder',
    ],
    caption: 'DAIKO DOKAN · SECOND YEAR PROJECT',
    featured: true,
  },
  {
    id: 'personal-timer',
    type: '02 / Android app',
    title: 'Personal Timer',
    description:
      'A Flutter app that counts down to my college classes using my weekly timetable and Nepal time.',
    technologies: ['Flutter', 'Android'],
    screenshots: ['Personal Timer project screenshot placeholder'],
    caption: 'MADE FOR MY WEEKLY ROUTINE',
    visualClass: 'timer-visual',
    layoutClass: 'timer-layout',
  },
]

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.5 10h10m-4-4 4 4-4 4" />
    </svg>
  )
}

function ScreenshotPlaceholder({ label }) {
  return (
    <div className="screenshot-placeholder" role="img" aria-label={label}>
      <span className="placeholder-mark" aria-hidden="true">
        +
      </span>
      <span>Screenshot coming soon</span>
    </div>
  )
}

function handleNavigationKey(event, current, count, navigate) {
  if (event.altKey || event.ctrlKey || event.metaKey) return

  let target
  switch (event.key) {
    case 'ArrowLeft':
      target = current - 1
      break
    case 'ArrowRight':
      target = current + 1
      break
    case 'Home':
      target = 0
      break
    case 'End':
      target = count - 1
      break
    default:
      return
  }

  event.preventDefault()
  navigate(Math.max(0, Math.min(target, count - 1)))
}

function ProjectGallery() {
  const panelRef = useRef(null)
  const galleryRef = useRef(null)
  const [activeProject, setActiveProject] = useState(0)

  function scrollToProject(index) {
    const gallery = galleryRef.current
    gallery.scrollTo({ left: index * gallery.clientWidth })
  }

  useEffect(() => {
    function scrollToProjectHash() {
      const id = window.location.hash.slice(1)
      const index = projects.findIndex((project) => project.id === id)
      if (index === -1) return

      // Only a direct project link should move the surrounding portfolio.
      const panel = panelRef.current
      panel.scrollIntoView({ block: 'nearest', inline: 'start' })
      panel.scrollTop = 0
      scrollToProject(index)
    }

    scrollToProjectHash()
    window.addEventListener('hashchange', scrollToProjectHash)
    return () => window.removeEventListener('hashchange', scrollToProjectHash)
  }, [])

  function handleGalleryScroll(event) {
    const { scrollLeft, clientWidth } = event.currentTarget
    if (!clientWidth) return

    const index = Math.round(scrollLeft / clientWidth)
    setActiveProject(Math.max(0, Math.min(index, projects.length - 1)))
  }

  function handleGalleryKeyDown(event) {
    handleNavigationKey(event, activeProject, projects.length, scrollToProject)
  }

  return (
    <section
      className="panel projects-panel"
      id="projects"
      ref={panelRef}
      aria-labelledby="projects-title"
      onKeyDown={handleGalleryKeyDown}
    >
      <div className="panel-inner projects-inner">
        <div className="projects-header">
          <h2 className="projects-heading" id="projects-title">
            Projects
          </h2>
          <div className="project-controls">
            <button
              type="button"
              className="project-button"
              aria-label="Previous project"
              aria-controls="project-gallery"
              disabled={activeProject === 0}
              onClick={() => scrollToProject(activeProject - 1)}
            >
              <ArrowIcon />
              <span>Previous project</span>
            </button>
            <span className="project-count" aria-live="polite" aria-atomic="true">
              {activeProject + 1} of {projects.length}
            </span>
            <button
              type="button"
              className="project-button"
              aria-label="Next project"
              aria-controls="project-gallery"
              disabled={activeProject === projects.length - 1}
              onClick={() => scrollToProject(activeProject + 1)}
            >
              <span>Next project</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
        <div
          className="project-gallery"
          id="project-gallery"
          ref={galleryRef}
          role="group"
          aria-label="Project gallery"
          aria-roledescription="carousel"
          aria-keyshortcuts="ArrowLeft ArrowRight Home End"
          tabIndex={0}
          onScroll={handleGalleryScroll}
        >
          {projects.map((project) => (
            <article
              className={`project-layout${project.featured ? ' project-featured' : ''}${project.layoutClass ? ` ${project.layoutClass}` : ''}`}
              id={project.id}
              key={project.id}
              aria-labelledby={`${project.id}-title`}
            >
              <div
                className={`project-visual${project.featured ? ' featured-visual' : ''}${project.visualClass ? ` ${project.visualClass}` : ''}`}
              >
                {project.screenshots.length > 1 ? (
                  <div className="placeholder-grid">
                    {project.screenshots.map((label, index) => (
                      <ScreenshotPlaceholder
                        key={`${project.id}-screenshot-${index}`}
                        label={label}
                      />
                    ))}
                  </div>
                ) : (
                  <ScreenshotPlaceholder label={project.screenshots[0]} />
                )}
                <span className="visual-caption">{project.caption}</span>
              </div>
              <div className="project-details">
                <p className="project-type">{project.type}</p>
                <h3 id={`${project.id}-title`}>{project.title}</h3>
                <p className="project-description">
                  {project.description}
                </p>
                <ul
                  className="tech-list"
                  aria-label="Technologies used"
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function App() {
  const scrollerRef = useRef(null)
  const [activePanel, setActivePanel] = useState(0)

  function navigateToPanel(index) {
    const targetIndex = Math.max(0, Math.min(panelIds.length - 1, index))
    const scroller = scrollerRef.current

    if (!scroller) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    scroller.scrollTo({
      left: targetIndex * scroller.clientWidth,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
    setActivePanel(targetIndex)
  }

  function handleScroll() {
    const scroller = scrollerRef.current
    if (!scroller || scroller.clientWidth === 0) return

    const nearestPanel = Math.round(scroller.scrollLeft / scroller.clientWidth)
    setActivePanel(
      Math.max(0, Math.min(panelIds.length - 1, nearestPanel)),
    )
  }

  function handleScrollerKeyDown(event) {
    if (event.target !== event.currentTarget) return
    handleNavigationKey(event, activePanel, panelIds.length, navigateToPanel)
  }

  return (
    <div className="portfolio-page">
      <div className="portfolio-shell">
        <header className="site-header">
          <a className="wordmark" href="#home">
            John Limbu<span>.</span>
          </a>
          <a
            className="header-github"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <svg width="18" height="18" aria-hidden="true" focusable="false">
              <use href="/icons.svg#github-icon" />
            </svg>
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </header>

        <main
          className="panel-scroller"
          ref={scrollerRef}
          aria-label="Portfolio panels"
          aria-keyshortcuts="ArrowLeft ArrowRight Home End"
          tabIndex={0}
          onKeyDown={handleScrollerKeyDown}
          onScroll={handleScroll}
        >
          <section
            className="panel home-panel"
            id="home"
            aria-labelledby="home-title"
          >
            <div className="panel-inner home-inner">
              <div className="hero-copy">
                <p className="eyebrow">
                  <span className="status-dot" aria-hidden="true" />
                  Computing student · Itahari, Nepal
                </p>
                <h1 id="home-title">
                  Hi, I’m
                  <br />
                  <span>John Limbu.</span>
                </h1>
                <p className="hero-intro">
                  I’m a BSc (Hons) Computing student in Itahari, Nepal. I build
                  web and mobile apps for everyday problems.
                </p>
                <p className="internship-note">
                  Currently seeking a four-month software development
                  internship.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">
                    Explore my work <ArrowIcon />
                  </a>
                  <a
                    className="button button-secondary"
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <img
                className="hero-portrait"
                src={profile}
                alt="Portrait of John Limbu."
              />
            </div>
          </section>

          <ProjectGallery />

          <section
            className="panel about-panel"
            id="about"
            aria-labelledby="about-title"
          >
            <div className="panel-inner about-inner">
              <div className="about-heading">
                <p className="eyebrow">The person behind the projects</p>
                <h2 id="about-title">A little about me</h2>
              </div>
              <div className="about-copy">
                <p>
                  I study at Itahari International College on its BSc (Hons)
                  Computing programme in partnership with London Metropolitan
                  University.
                </p>
                <a
                  className="text-link"
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Find me on GitHub <ArrowIcon />
                </a>
              </div>
              <footer className="about-footer">
                Designed and built with care in Itahari, Nepal.
              </footer>
            </div>
          </section>
        </main>

        <div className="bottom-controls">
          <div className="panel-step-controls">
            <button data-site-previous=""
              className="step-button"
              type="button"
              onClick={() => navigateToPanel(activePanel - 1)}
              disabled={activePanel === 0}
              aria-label={`Previous panel${activePanel > 0 ? `: ${panelNames[activePanel - 1]}` : ''}`}
            >
              <span aria-hidden="true">←</span> Previous
            </button>
            <button
              className="step-button"
              type="button"
              onClick={() => navigateToPanel(activePanel + 1)}
              disabled={activePanel === panelIds.length - 1}
              aria-label={`Next panel${activePanel < panelIds.length - 1 ? `: ${panelNames[activePanel + 1]}` : ''}`}
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
          <nav className="panel-nav" aria-label="Portfolio sections">
            {panelNames.map((name, index) => (
              <a
                key={panelIds[index]}
                href={`#${panelIds[index]}`}
                aria-current={activePanel === index ? 'page' : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}

export default App
