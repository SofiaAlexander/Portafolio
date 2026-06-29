function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <p className="text-sm">
          © {new Date().getFullYear()} Ana Sofía Soto Alexander Anderson. Todos los derechos reservados.
        </p>

        <div className="flex gap-6">
          
        <a href="https://github.com/SofiaAlexander"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          
        <a href="https://www.linkedin.com/in/ana-sof%C3%ADa-soto-alexander-anderson-a3a08b365/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          
        <a href="mailto:sofia.alexander2003@gmail.com"
            className="hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer