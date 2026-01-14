export default function Home() {
  return (
    <main className="bg-white">
      
      <section className="min-h-screen flex flex-col items-center justify-center relative gap-16">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-black">
          Yiming Su
        </h1>
        <nav>
          <ul className="flex gap-12 md:gap-16 text-sm">
            <li>
              <a 
                href="#about" 
                className="text-neutral-400 hover:text-burgundy transition-colors duration-300 uppercase tracking-[0.2em]"
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#projects" 
                className="text-neutral-400 hover:text-burgundy transition-colors duration-300 uppercase tracking-[0.2em]"
              >
                Projects
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className="text-neutral-400 hover:text-burgundy transition-colors duration-300 uppercase tracking-[0.2em]"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
            className="black"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center py-32 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-16">
            About
          </h2>
          <div className="space-y-10 text-neutral-500 leading-loose">
            <p className="text-2xl md:text-3xl text-black font-light leading-relaxed">
              Student and software developer at UBC. Previously interned at Nokia.
            </p>
            <p className="text-base leading-loose">
              Interested in application and integration of AI and ML in technologies, data science, and full-stack development.
            </p>
            <p className="text-base leading-loose">
              Big fan of NBA, ancient/medieval history, and 3d blender animation.
            </p>
            <div className="pt-16 mt-10">
              <h3 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-8">Technologies</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Tailwind CSS', 'Git'].map((tech) => (
                  <span key={tech} className="text-sm text-neutral-400">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


    </main>
  );
}
