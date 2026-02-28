import { useEffect } from 'react';
import { CustomCursor } from './components/ui/CustomCursor';
import { ThemeSwitcher } from './components/ui/ThemeSwitcher';
import { Navbar } from './components/ui/Navbar';
import { GlobalParticles } from './components/ui/GlobalParticles';
import { PageTransition } from './components/layout/PageTransition';
import { Hero } from './components/sections/Hero';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
    // Attempt to prevent browser from restoring previous scroll position
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-bg dark:bg-dark-bg text-neutral-text dark:text-dark-text selection:bg-accent selection:text-white">
      <CustomCursor />
      <ThemeSwitcher />
      <Navbar />
      <GlobalParticles />

      <PageTransition isAnimating={false}>
        <main className="w-full relative z-10">
          <Hero />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </PageTransition>
    </div>
  );
}

export default App;
