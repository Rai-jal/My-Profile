import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Footer from "./components/Footer";

function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <nav className="container-wide mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="font-serif text-base sm:text-lg font-semibold text-foreground no-underline hover:opacity-90 shrink-0"
          >
            Raihanna Jalloh
          </a>
          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href="#projects"
              className="text-xs sm:text-sm text-muted-foreground no-underline hover:text-foreground transition-colors whitespace-nowrap"
            >
              Projects
            </a>
            <a
              href="mailto:jallohraihanna123@gmail.com"
              className="text-xs sm:text-sm text-muted-foreground no-underline hover:text-foreground transition-colors whitespace-nowrap"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {isDark ? (
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>
      <main>
        <section id="hero" aria-label="Hero">
          <Hero />
        </section>
        <section id="about" aria-label="About">
          <About />
        </section>
        <section id="skills" aria-label="Skills">
          <Skills />
        </section>
        <section id="projects" aria-label="Projects">
          <Projects />
        </section>
        <section id="experience" aria-label="Experience">
          <Experience />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
