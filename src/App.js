import './App.css';
import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { projects } from './data';

/* ── Modular Step Components ── */
import Background from './components/Background';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import SelectedWork from './components/SelectedWork';
import Approach from './components/Approach';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

const positionCursor = (element, x, y) => {
  if (!element) return;
  element.style.setProperty('--cursor-x', `${x}px`);
  element.style.setProperty('--cursor-y', `${y}px`);
};

/* ── Text scramble characters ── */
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [scrambleText, setScrambleText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [projectSearch, setProjectSearch] = useState('');
  const [viewMode, setViewMode] = useState('studio'); // 'studio' | 'grid'
  const [selectedStudioId, setSelectedStudioId] = useState(projects[0]?.id || 'waterpanda');
  const [theme, setTheme] = useState(() => window.localStorage.getItem('portfolio-theme') || 'dark');

  /* ── Animation & DOM Refs ── */
  const appRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const mousePos = useRef({ x: -9999, y: -9999 });
  const dotPos = useRef({ x: -9999, y: -9999 });
  const ringPos = useRef({ x: -9999, y: -9999 });
  const glowPos = useRef({ x: -9999, y: -9999 });
  const mouseActiveRef = useRef(false);
  const rafRef = useRef(null);
  const expTrackRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  /* ── Text scramble animation ── */
  useEffect(() => {
    const targetText = '> Software Developer_';
    let frame = 0;
    const totalFrames = targetText.length * 3;
    let animFrame;

    const animate = () => {
      frame++;
      const progress = Math.min(frame / totalFrames, 1);
      const revealedCount = Math.floor(progress * targetText.length);

      let result = '';
      for (let i = 0; i < targetText.length; i++) {
        if (i < revealedCount) {
          result += targetText[i];
        } else if (i === revealedCount) {
          result += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        } else {
          result += Math.random() > 0.5 ? SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)] : ' ';
        }
      }

      setScrambleText(result);

      if (frame < totalFrames + 10) {
        animFrame = requestAnimationFrame(animate);
      } else {
        setScrambleText(targetText);
      }
    };

    const timeout = setTimeout(() => {
      animFrame = requestAnimationFrame(animate);
    }, 800);

    return () => {
      clearTimeout(timeout);
      if (animFrame) cancelAnimationFrame(animFrame);
    };
  }, []);

  /* ── Smooth trailing cursor elements only while they are moving ── */
  const animateCursor = useCallback(() => {
    const mx = mousePos.current.x;
    const my = mousePos.current.y;

    ringPos.current.x += (mx - ringPos.current.x) * 0.65;
    ringPos.current.y += (my - ringPos.current.y) * 0.65;
    glowPos.current.x += (mx - glowPos.current.x) * 0.35;
    glowPos.current.y += (my - glowPos.current.y) * 0.35;

    positionCursor(ringRef.current, ringPos.current.x, ringPos.current.y);
    positionCursor(glowRef.current, glowPos.current.x, glowPos.current.y);

    const ringDistance = Math.max(Math.abs(mx - ringPos.current.x), Math.abs(my - ringPos.current.y));
    const glowDistance = Math.max(Math.abs(mx - glowPos.current.x), Math.abs(my - glowPos.current.y));
    if (Math.max(ringDistance, glowDistance) > 0.5) {
      rafRef.current = requestAnimationFrame(animateCursor);
    } else {
      rafRef.current = null;
    }
  }, []);

  /* ── Track mouse globally ── */
  useEffect(() => {
    const isFine = window.matchMedia?.('(pointer: fine)')?.matches;
    if (!isFine) return;

    const appEl = appRef.current;

    const onMove = (e) => {
      if (!mouseActiveRef.current) {
        mouseActiveRef.current = true;
        dotPos.current.x = e.clientX;
        dotPos.current.y = e.clientY;
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        glowPos.current.x = e.clientX;
        glowPos.current.y = e.clientY;
        positionCursor(ringRef.current, e.clientX, e.clientY);
        positionCursor(glowRef.current, e.clientX, e.clientY);
        appEl?.classList.add('cursor-active');
      }
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      positionCursor(dotRef.current, e.clientX, e.clientY);

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(animateCursor);
      }
    };

    const onLeave = () => {
      appEl?.classList.remove('cursor-active');
    };

    const onEnter = () => {
      appEl?.classList.add('cursor-active');
    };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [animateCursor]);

  /* ── Cursor hover state ── */
  useEffect(() => {
    const isFine = window.matchMedia?.('(pointer: fine)')?.matches;
    if (!isFine) return;

    const hoverables = document.querySelectorAll('a, button, [data-hover]');
    const appEl = appRef.current;

    const onEnter = () => appEl?.classList.add('cursor-hovering');
    const onLeave = () => appEl?.classList.remove('cursor-hovering');

    hoverables.forEach((el) => {
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointerleave', onLeave);
    });

    return () => {
      hoverables.forEach((el) => {
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
      });
    };
  }, [menuOpen, activeProject, viewMode, selectedCategory, projectSearch]);

  /* ── Scroll tracking ── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height ? window.scrollY / height : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Scroll reveal observer ── */
  useEffect(() => {
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-container';
    const elements = document.querySelectorAll(selectors);

    if (!window.IntersectionObserver) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '50px 0px 50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewMode, selectedCategory, projectSearch]);

  /* ── 3D tilt on cards ── */
  useEffect(() => {
    const cards = document.querySelectorAll('.value-card, .exp-card, .skill-cluster, .matrix-card, .approach-card');

    const onMove = (e) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -4;
      const ry = ((x - cx) / cx) * 4;

      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    };

    const onLeave = (e) => {
      e.currentTarget.style.transform = '';
    };

    cards.forEach((c) => {
      c.addEventListener('mousemove', onMove);
      c.addEventListener('mouseleave', onLeave);
    });

    return () => {
      cards.forEach((c) => {
        c.removeEventListener('mousemove', onMove);
        c.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [viewMode, selectedCategory, projectSearch]);

  /* ── Modal lock ── */
  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    const onEscape = (e) => e.key === 'Escape' && setActiveProject(null);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onEscape);
    };
  }, [activeProject]);

  /* ── Experience carousel navigation ── */
  const scrollExperience = (dir) => {
    if (!expTrackRef.current) return;
    const scrollAmt = 400;
    expTrackRef.current.scrollBy({ left: dir * scrollAmt, behavior: 'smooth' });
  };

  /* ── Skill categories config (Step 3) ── */
  const skillCategories = [
    { key: 'Frontend', label: 'Frontend Engine & UI', icon: '◈', desc: 'Component-driven architectures & fluid animations', tag: 'PRIMARY', cls: 'frontend' },
    { key: 'Backend', label: 'Backend & API Architecture', icon: '⬡', desc: 'Server environments, microservices & RESTful endpoints', tag: 'SERVER', cls: 'backend' },
    { key: 'Database', label: 'Data Persistence', icon: '◇', desc: 'Document databases & relational schema design', tag: 'STORAGE', cls: 'database' },
    { key: 'Tools', label: 'Developer Ecosystem', icon: '⌘', desc: 'Version control, IDE automation & design handoff', tag: 'TOOLING', cls: 'tools' },
  ];

  /* ── Project Filter & Studio Logic (Step 4) ── */
  const projectCategories = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ['ALL', ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = selectedCategory === 'ALL' || p.category === selectedCategory;
      if (!matchCat) return false;
      if (!projectSearch.trim()) return true;
      const q = projectSearch.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        (p.metrics && p.metrics.some((m) => m.toLowerCase().includes(q)))
      );
    });
  }, [selectedCategory, projectSearch]);

  const currentStudioProject = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === selectedStudioId);
    return found || filteredProjects[0] || projects[0];
  }, [filteredProjects, selectedStudioId]);

  return (
    <div className="App" ref={appRef} style={{ '--scroll-progress': `${scrollProgress * 100}%` }}>
      {/* Background Starfield & Ambient Nebula */}
      <Background />

      {/* Custom Mouse Cursor */}
      <CustomCursor dotRef={dotRef} ringRef={ringRef} glowRef={glowRef} />

      {/* Navigation Bar */}
      <Navbar
        scrolled={scrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrollProgress={scrollProgress}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Sections */}
      <Hero scrambleText={scrambleText} />

      <main>
        {/* Step 1: About Section */}
        <About />

        {/* Step 2: Journey / Experience Section */}
        <Experience expTrackRef={expTrackRef} scrollExperience={scrollExperience} />

        {/* Step 3: Skills / Toolkit Section */}
        <Skills skillCategories={skillCategories} />

        {/* Step 4: Selected Work Section */}
        <SelectedWork
          projects={projects}
          projectCategories={projectCategories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          projectSearch={projectSearch}
          setProjectSearch={setProjectSearch}
          viewMode={viewMode}
          setViewMode={setViewMode}
          filteredProjects={filteredProjects}
          currentStudioProject={currentStudioProject}
          setSelectedStudioId={setSelectedStudioId}
          setActiveProject={setActiveProject}
        />

        {/* Step 5: Approach Section */}
        <Approach />
      </main>

      {/* Footer */}
      <Footer />

      {/* Case Study Modal Popup */}
      <ProjectModal activeProject={activeProject} setActiveProject={setActiveProject} />
    </div>
  );
}

export default App;
