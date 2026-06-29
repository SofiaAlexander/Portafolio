import ProjectCard from './ProjectCard'
import useScrollAnimation from '../hooks/useScrollAnimation'

const projects = [
  {
    id: 1,
    title: 'Sistema de Supervisión y Control Antifraude',
    description:
      'Plataforma que automatiza la revisión de conversaciones de agentes de atención al cliente, detectando incumplimientos de guion y alertas de fraude mediante reglas configurables.',
    technologies: ['React', 'Vite', 'Tailwind', 'FastAPI', 'SQLAlchemy', 'JWT'],
    link: 'https://github.com/SofiaAlexander/sistema-antifraude',
  },
]

function Projects() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      id="projects"
      className={`py-24 px-6 bg-white dark:bg-gray-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Proyectos
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12">
          Algunos de los proyectos en los que he trabajado.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects