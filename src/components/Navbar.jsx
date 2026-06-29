import { useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'

function Navbar({ isDarkMode, toggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 shadow-md z-50 transition-colors">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold text-gray-800 dark:text-white">
          A<span className="text-blue-600">.S.</span>
        </span>

        <ul className="hidden md:flex items-center gap-8 text-gray-600 dark:text-gray-300 font-medium">
          <li><a href="#inicio" className="hover:text-blue-600">Inicio</a></li>
          <li><a href="#about" className="hover:text-blue-600">Sobre mí</a></li>
          <li><a href="#projects" className="hover:text-blue-600">Proyectos</a></li>
          <li><a href="#skills" className="hover:text-blue-600">Habilidades</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contacto</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
            aria-label="Cambiar tema claro/oscuro"
          >
            {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>

          
          <a href="/cv.pdf"
            download
            className="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Descargar CV
          </a>

          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-800 dark:text-white"
            aria-label="Abrir menú de navegación"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-6 pb-6 text-gray-600 dark:text-gray-300 font-medium">
          <li><a href="#inicio" onClick={toggleMenu} className="hover:text-blue-600">Inicio</a></li>
          <li><a href="#about" onClick={toggleMenu} className="hover:text-blue-600">Sobre mí</a></li>
          <li><a href="#projects" onClick={toggleMenu} className="hover:text-blue-600">Proyectos</a></li>
          <li><a href="#skills" onClick={toggleMenu} className="hover:text-blue-600">Habilidades</a></li>
          <li><a href="#contact" onClick={toggleMenu} className="hover:text-blue-600">Contacto</a></li>
          <li>
            
            <a href="/cv.pdf"
              download
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Descargar CV
            </a>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar