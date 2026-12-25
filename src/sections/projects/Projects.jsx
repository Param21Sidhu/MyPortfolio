import { useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, X } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import ActionLink from '../../components/ui/ActionLink'
import { projects, repositories } from '../../data/projects'
import { profile } from '../../data/profile'
import ProjectCard, { Tags } from './ProjectCard'
import styles from './Projects.module.css'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  function openProject(project) {
    setSelected(project)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <SectionHeading label="Projects">Selected work.</SectionHeading>
        <div className={styles.grid}>
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>
        <div className={styles.repoHeading}>
          <h3>More on GitHub</h3>
          <a href={profile.links.github + '?tab=repositories'}>All repositories <ArrowUpRight size={17} /></a>
        </div>
        <div className={styles.repos}>
          {repositories.map(({ name, description }) => (
            <a key={name} href={profile.links.github + '/' + name}>
              <BookOpen size={19} aria-hidden="true" />
              <strong>{name}</strong>
              <ArrowUpRight size={17} aria-hidden="true" />
              <span>{description}</span>
            </a>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="project-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className={styles.copy}>
          <button className={styles.close} type="button" aria-label="Close project"
            onClick={() => dialog.current.close()}><X size={22} /></button>
          {selected && (
            <>
              <span>{selected.category}</span>
              <h3 id="project-title">{selected.title}</h3>
              <p>{selected.summary}</p>
              <h4>{selected.focus}</h4>
              <p>{selected.detail}</p>
              <Tags items={selected.tags} />
              {selected.demo && <ActionLink href={selected.demo} icon={ArrowUpRight}>Play live demo</ActionLink>}
              {selected.source && <ActionLink href={selected.source} variant={selected.demo ? 'secondary' : 'primary'} icon={ArrowUpRight}>View source</ActionLink>}
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}
