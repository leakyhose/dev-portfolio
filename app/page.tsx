import Image from "next/image";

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
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-16 text-center">
            About
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden relative shrink-0">
              <Image 
                src="/fonts/images/yimingsu.png" 
                alt="Yiming Su" 
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6 text-neutral-500 leading-loose text-center md:text-left">
              <p className="text-2xl md:text-3xl text-black font-light leading-relaxed">
                Student and software developer at UBC. Previously interned at Nokia.
              </p>
              <p className="text-base leading-loose">
                Interested in application and integration of AI and ML in technologies, data science, and full-stack development.
              </p>
              <p className="text-base leading-loose">
                Also interested in the NBA, ancient/medieval history, 3d blender animation, and the world&apos;s biggest Russell Westbrook fan.
              </p>
            </div>
          </div>
          <div className="pt-16 mt-10 text-center">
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
      </section>

      <section id="projects" className="min-h-screen py-32 px-8 flex flex-col items-center justify-center">
        <div className="w-full max-w-4xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-20 text-center">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            
            <article className="group">
              <div className="aspect-video bg-neutral-100 mb-6 rounded-sm overflow-hidden relative">
                <Image 
                  src="/fonts/images/racecardhome.png" 
                  alt="RaceCard.io" 
                  fill
                  className="object-cover object-center"
                />
              </div>
              <h3 className="text-xl font-medium text-black mb-3 group-hover:text-burgundy transition-colors">
                RaceCard.io
              </h3>
              <p className="text-neutral-500 mb-4 leading-relaxed text-sm">
Multiplayer web-based flashcard and trivia app with AI-generated multiple-choice questions. Compete live with friends using your own decks or play community-published sets.              </p>
              <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
                <span>TypeScript</span>
                <span>·</span>
                <span>React</span>
                <span>·</span>
                <span>Socket.IO</span>
                <span>·</span>
                <span>AWS EC2</span>
                <span>·</span>
                <span>Docker</span>
                <span>·</span>
                <span>PostgreSQL</span>
                <span>·</span>
                <span>OpenAI API</span>
              </div>
            </article>

            <article className="group">
              <div className="aspect-video bg-neutral-100 mb-6 rounded-sm overflow-hidden relative">
                <Image 
                  src="/fonts/images/nytai.png" 
                  alt="NYT Connections Solver" 
                  fill
                  className="object-cover object-center"
                />
              </div>
              <h3 className="text-xl font-medium text-black mb-3 group-hover:text-burgundy transition-colors">
                NYT&apos;s Connections Solver
              </h3>
              <p className="text-neutral-500 mb-4 leading-relaxed text-sm">
                Algorithm that solves NYT&apos;s Connections problems with 85%+ accuracy using natural language processing, clustering, and semantic similarity techniques.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
                <span>Python</span>
                <span>·</span>
                <span>FastText</span>
                <span>·</span>
                <span>Flask</span>
                <span>·</span>
                <span>React</span>
                <span>·</span>
                <span>AWS DynamoDB</span>
                <span>·</span>
                <span>AWS Lambda</span>
                <span>·</span>
                <span>pandas</span>
                <span>·</span>
                <span>NumPy</span>
              </div>
            </article>

            <article className="group">
              <div className="aspect-video bg-neutral-100 mb-6 rounded-sm overflow-hidden relative">
                <Image 
                  src="/fonts/images/opentriviadatabase.png" 
                  alt="Open Trivia Dataset" 
                  fill
                  className="object-cover object-center"
                />
              </div>
              <h3 className="text-xl font-medium text-black mb-3 group-hover:text-burgundy transition-colors">
                Open Trivia Dataset
              </h3>
              <p className="text-neutral-500 mb-4 leading-relaxed text-sm">
                Script that extracts around 5 thousand trivia questions from Open Trivia Database, bypassing API rate limiting by keying results.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
                <span>Python</span>
                <span>·</span>
                <span>REST APIs</span>
              </div>
            </article>

            <article className="group">
              <div className="aspect-video bg-neutral-100 mb-6 rounded-sm overflow-hidden relative">
                <Image 
                  src="/fonts/images/devportfolio.png" 
                  alt="Personal Portfolio" 
                  fill
                  className="object-cover object-center"
                />
              </div>
              <h3 className="text-xl font-medium text-black mb-3 group-hover:text-burgundy transition-colors">
                Personal Portfolio
              </h3>
              <p className="text-neutral-500 mb-4 leading-relaxed text-sm">
                Personal developer portfolio website built with Next.js and Tailwind CSS, showcasing projects and skills.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-neutral-400">
                <span>Next.js</span>
                <span>·</span>
                <span>React</span>
                <span>·</span>
                <span>TypeScript</span>
                <span>·</span>
                <span>Tailwind CSS</span>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center py-32 px-8">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-3xl md:text-4xl text-black font-light mb-10">
            Contact Me
          </p>
          <a 
            href="mailto:hello@yimingsu.com" 
            className="inline-block text-burgundy hover:text-black transition-colors duration-300"
          >
            yimingsu2007@gmail.com
          </a>
          <div className="flex justify-center gap-6 mt-16">
            <a 
              href="https://github.com/leakyhose" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-burgundy transition-colors duration-300 uppercase text-xs tracking-[0.2em]"
            >
              GitHub
            </a>
            <a 
              href="https://linkedin.com/yiming-su" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-burgundy transition-colors duration-300 uppercase text-xs tracking-[0.2em]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
