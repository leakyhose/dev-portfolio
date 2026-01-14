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

    </main>
  );
}
