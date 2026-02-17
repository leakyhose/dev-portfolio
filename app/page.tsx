"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("dark");
    } else {
      document.body.classList.add("dark");
    }
  }, [darkMode]);

  return (
    <main className={`${darkMode ? "bg-white" : "bg-[#0a0a0a]"} transition-colors duration-300`}>

      <section className="min-h-screen flex flex-col items-center justify-center relative gap-16">
        <div className="flex flex-col items-center gap-4 md:gap-6">
          <input
            type="checkbox"
            className="l scale-125 md:scale-150"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          />
          <h1 className={`text-6xl md:text-8xl font-bold tracking-tight ${darkMode ? "text-black" : "text-white"} transition-colors duration-300`}>
            Yiming Su
          </h1>
        </div>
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
        
        <a href="#about" className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer hover:text-burgundy transition-colors">
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </a>

        
      </section>

      <section id="about" className="min-h-screen pt-20 pb-32 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-16 text-center">
            About
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden relative shrink-0">
              <Image 
                src="/fonts/images/yimingsu.jpg" 
                alt="Yiming Su" 
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6 text-neutral-500 leading-loose text-center md:text-left">
              <p className="text-2xl md:text-3xl text-black font-light leading-relaxed">
                CS Major @ <span className="highlight-pill">UBC</span>. Prev @ <span className="highlight-pill-teal">Nokia</span>.
              </p>
              <p className="text-base leading-loose">
                Interested in application and integration of AI and ML in technologies, data science, and full-stack development.
              </p>
              <p className="text-base leading-loose">
                Also interested in the NBA, ancient/medieval history, 3d blender animation.
              </p>
            </div>
          </div>
          <div className="pt-16 mt-10 text-center">
            <h3 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-8">Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Tailwind CSS', 'Git', 'Socket.IO', 'AWS EC2', 'AWS Lambda', 'AWS DynamoDB', 'Docker', 'OpenAI API', 'FastText', 'Flask', 'pandas', 'NumPy'].map((tech) => (
                <span key={tech} className="text-sm text-neutral-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <a href="#projects" className="block mt-20 animate-bounce cursor-pointer hover:text-burgundy transition-colors mx-auto w-fit">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </section>

      <section id="projects" className="min-h-screen pt-20 pb-32 px-8">
        <div className="w-full max-w-5xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.3em] text-burgundy mb-20 text-center">
            Projects
          </h2>
          <div className="space-y-24">

            {/* Featured Project - Full Width */}
            <article className="group">
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
                <a href="https://racecard.io" target="_blank" rel="noopener noreferrer" className="block w-full md:w-3/5">
                  <div className="aspect-video bg-neutral-100 rounded-sm overflow-hidden relative group-hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src="/fonts/images/racecardhome.gif"
                      alt="RaceCard.io"
                      fill
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </a>
                <div className="w-full md:w-2/5">
                  <div className="flex items-center gap-2 mb-3">
                    <a href="https://racecard.io" target="_blank" rel="noopener noreferrer">
                      <h3 className="text-2xl font-medium text-black group-hover:text-burgundy transition-colors">
                        RaceCard.io
                      </h3>
                    </a>
                    <a href="https://github.com/leakyhose/racecard" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-burgundy transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                  <p className="text-neutral-500 mb-4 leading-relaxed text-sm">
                    Multiplayer web-based flashcard and trivia app with AI-generated multiple-choice questions. Compete live with friends using your own decks or play community-published sets.
                  </p>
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
                </div>
              </div>
            </article>

            {/* Second Project - Reversed Layout */}
            <article className="group">
              <div className="flex flex-col md:flex-row-reverse gap-8 md:gap-12 items-center">
                <a href="https://leakyhose.github.io/nyt-connections-ai" target="_blank" rel="noopener noreferrer" className="block w-full md:w-3/5">
                  <div className="aspect-video bg-neutral-100 rounded-sm overflow-hidden relative group-hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src="/fonts/images/nytai.gif"
                      alt="NYT Connections Solver"
                      fill
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </a>
                <div className="w-full md:w-2/5 md:text-right">
                  <div className="flex items-center gap-2 mb-3 md:justify-end">
                    <a href="https://leakyhose.github.io/nyt-connections-ai" target="_blank" rel="noopener noreferrer">
                      <h3 className="text-2xl font-medium text-black group-hover:text-burgundy transition-colors">
                        NYT&apos;s Connections Solver
                      </h3>
                    </a>
                    <a href="https://github.com/leakyhose/nyt-connections-ai" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-burgundy transition-colors">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  </div>
                  <p className="text-neutral-500 mb-4 leading-relaxed text-sm">
                    Algorithm that solves NYT&apos;s Connections problems with 85%+ accuracy using natural language processing, clustering, and semantic similarity techniques.
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs text-neutral-400 md:justify-end">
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
                </div>
              </div>
            </article>

            {/* Smaller Projects Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <article className="group">
                <a href="https://github.com/leakyhose/open-trivia-dataset" target="_blank" rel="noopener noreferrer" className="block">
                  <div className="aspect-video bg-neutral-100 mb-6 rounded-sm overflow-hidden relative group-hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src="/fonts/images/opentriviadatabase.png"
                      alt="Open Trivia Dataset"
                      fill
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </a>
                <div className="flex items-center gap-2 mb-3">
                  <a href="https://github.com/leakyhose/open-trivia-dataset" target="_blank" rel="noopener noreferrer">
                    <h3 className="text-xl font-medium text-black group-hover:text-burgundy transition-colors">
                      Open Trivia Dataset
                    </h3>
                  </a>
                  <a href="https://github.com/leakyhose/open-trivia-dataset" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-burgundy transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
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
                <Link href="/" className="block">
                  <div className="aspect-video bg-neutral-100 mb-6 rounded-sm overflow-hidden relative group-hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src="/fonts/images/devportfolio.png"
                      alt="Personal Portfolio"
                      fill
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </Link>
                <div className="flex items-center gap-2 mb-3">
                  <Link href="/">
                    <h3 className="text-xl font-medium text-black group-hover:text-burgundy transition-colors">
                      Personal Portfolio
                    </h3>
                  </Link>
                  <a href="https://github.com/leakyhose/dev-portfolio" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-burgundy transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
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
          <a href="#contact" className="block mt-20 animate-bounce cursor-pointer hover:text-burgundy transition-colors mx-auto w-fit">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen pt-20 pb-32 px-8">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-3xl md:text-4xl text-black font-light mb-10">
            Contact Me
          </p>
          <div className="flex justify-center gap-6 mb-10">
            <a 
              href="https://github.com/leakyhose" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-burgundy transition-colors duration-300"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/in/yiming-su-b0115418b/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-burgundy transition-colors duration-300"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
          <a 
            href="mailto:yimingsu2007@gmail.com" 
            className="inline-block text-burgundy hover:text-black transition-colors duration-300"
          >
            yimingsu2007@gmail.com
          </a>
        </div>
      </section>

    </main>
  );
}
