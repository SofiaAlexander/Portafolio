import useScrollAnimation from '../hooks/useScrollAnimation'

function Hero() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      id="inicio"
      className={`min-h-screen flex items-center pt-20 px-6 bg-white dark:bg-gray-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-blue-600 font-medium mb-3">
            Hola, soy Ana Sofía
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            Construyo interfaces que conectan con la lógica de negocio detrás de ellas.
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-md">
            Desarrolladora Front-End enfocada en React, JavaScript y Tailwind CSS.
          </p>
          <div className="flex gap-4">
            
            <a href="#projects"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Ver proyectos
            </a>
            
            <a href="#contact"
              className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Contáctame
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 text-6xl font-bold">
            A.S.
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero