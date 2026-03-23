import { useState, useMemo } from 'react'
import { projectsData, categories } from '../../data/projectsData'
import withFadeIn from '../../hoc/withFadeIn'
import ProjectCard from '../../components/ProjectCard/ProjectCard'
import Modal from '../../components/Modal/Modal'
import styles from './Projects.module.scss'

function ProjectsContent() {
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory = filter === 'all' || project.category === filter
      const matchesSearch =
        searchQuery === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        )
      return matchesCategory && matchesSearch
    })
  }, [filter, searchQuery])

  return (
    <div className={styles.projects}>
      <h1 className={styles.pageTitle}>My Projects</h1>

      <div className={styles.controls}>
        <input
          type="search"
          placeholder="Search projects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.search}
          aria-label="Search projects"
        />
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className={styles.noResults}>No projects match your search.</p>
      )}

      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
        >
          <div className={styles.modalContent}>
            <span className={styles.modalEmoji}>{selectedProject.image}</span>
            <p>{selectedProject.description}</p>
            <div className={styles.techList}>
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className={styles.techTag}>
                  {tech}
                </span>
              ))}
            </div>
            {selectedProject.link && (
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.githubLink}
              >
                View on GitHub →
              </a>
            )}
          </div>
        </Modal>
      )}
    </div>
  )
}

const Projects = withFadeIn(ProjectsContent)
export default Projects
