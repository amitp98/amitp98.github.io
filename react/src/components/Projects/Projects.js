import { useEffect, useRef } from 'react'
import { projects } from '../../portfolio'
import ProjectContainer from '../ProjectContainer/ProjectContainer'
import './Projects.css'

const Projects = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const rows = section?.querySelectorAll('.projects__row')
    if (!rows || rows.length < 2) return

    const lastRow = rows[rows.length - 1]
    let frame = 0
    const update = () => {
      frame = 0
      const sectionTop = section.getBoundingClientRect().top
      const lastRowTop = lastRow.getBoundingClientRect().top
      const firstRowHeight = rows[0].offsetHeight
      const progress = Math.max(0, Math.min(1, 1 - (lastRowTop - Math.max(0, sectionTop)) / firstRowHeight))
      section.style.setProperty('--project-stack-scale', String(1 - progress * 0.08))
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  if (!projects.length) return null

  const rows = []
  for (let index = 0; index < projects.length; index += 3) {
    rows.push(projects.slice(index, index + 3))
  }

  return (
    <section id='projects' ref={sectionRef} className='section projects'>
      <h2 className='section__title'>Projects</h2>

      {rows.map((row) => (
        <div className='projects__row' key={row[0].name}>
          <div className='projects__grid'>
            {row.map((project) => (
              <ProjectContainer key={project.name} project={project} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export default Projects
