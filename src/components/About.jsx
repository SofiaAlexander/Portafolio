import useScrollAnimation from '../hooks/useScrollAnimation'

const skills = [
  { id: 1, name: 'React' },
  { id: 2, name: 'JavaScript' },
  { id: 3, name: 'Tailwind CSS' },
  { id: 4, name: 'Python' },
  { id: 5, name: 'FastAPI' },
  { id: 6, name: 'Git' },
]

function About() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      id="about"
      className={`py-24 px-6 bg-gray-50 dark:bg-gray-800 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Sobre mí
        </h2>

        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
          Soy desarrolladora Front-End enfocada en construir interfaces claras
          y funcionales con React, JavaScript y Tailwind CSS. Disfruto especialmente
          los proyectos donde la interfaz debe comunicar reglas de negocio complejas
          de forma simple para el usuario final.
        </p>

        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-10">
          Estoy iniciando mi carrera profesional, construyendo proyectos reales
          como un sistema de supervisión y control antifraude, donde diseñé tanto
          la lógica como la experiencia de usuario para que un supervisor no
          técnico pudiera usarla sin fricción.
        </p>

        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Tecnologías con las que trabajo
        </h3>

        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill.id}
              className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-200 font-medium shadow-sm"
            >
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About