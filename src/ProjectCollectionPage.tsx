import { useEffect } from "react"
import { Link, useLocation } from "react-router"
import ProjectSection, { ProjectTitle } from "./ProjectSection"
import {
  PROJECT_COLLECTIONS,
  PROJECTS_BY_COLLECTION,
  projectCollectionPath,
} from "./projectCollections"

const collections = Object.values(PROJECT_COLLECTIONS)

export default function ProjectCollectionPage() {
  const { hash } = useLocation()
  const current = collections.find(({ id }) => hash === `#${id}`) ?? collections[0]
  useEffect(() => {
    const previousTitle = document.title
    document.title = "Projects — Kurt Deduyo"
    return () => {
      document.title = previousTitle
    }
  }, [])

  let projectIndex = 0

  return (
    <main>
      <ProjectTitle title="Projects" heading="h1" animate={false} className="sr-only" />
      <nav aria-label="Project categories" className="compact-keyboard project-category-nav is-visible">
        <Link to="/" viewTransition>
          <span className="nav-label">home</span>
        </Link>
        {collections.map(({ id, title }) => (
          <Link
            key={id}
            to={projectCollectionPath(id)}
            aria-current={current.id === id ? "location" : undefined}
          >
            <span className="nav-label">{title}</span>
          </Link>
        ))}
      </nav>
      {collections.map(({ id, title }) => {
        const projects = PROJECTS_BY_COLLECTION[id]
        return (
          <section key={id} id={id} aria-label={title}>
            {projects.length ? projects.map((project) => (
              <ProjectSection
                key={project.id}
                {...project}
                categoryLabel={title}
                visualLeft={projectIndex++ % 2 === 1}
              />
            )) : (
              <div className="project-section project-category-empty">
                <div className="project-spine" data-name="Spine">
                  <div className="project-spine-content">
                    <div className="project-intro" data-name="Hero Section">
                      <ProjectTitle title={title} animate={false} />
                      <p className="project-subtitle">No projects yet.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )
      })}
    </main>
  )
}
