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

/* ── Lerp utility ── */
const lerp = (a, b, t) => a + (b - a) * t;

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

  /* ── Smooth cursor animation loop ── */
  const animateCursor = useCallback(() => {
    const mx = mousePos.current.x;
    const my = mousePos.current.y;

    dotPos.current.x = lerp(dotPos.current.x, mx, 0.35);
    dotPos.current.y = lerp(dotPos.current.y, my, 0.35);
    ringPos.current.x = lerp(ringPos.current.x, mx, 0.15);
    ringPos.current.y = lerp(ringPos.current.y, my, 0.15);
    glowPos.current.x = lerp(glowPos.current.x, mx, 0.08);
    glowPos.current.y = lerp(glowPos.current.y, my, 0.08);

    if (dotRef.current) {
      dotRef.current.style.left = `${dotPos.current.x}px`;
      dotRef.current.style.top = `${dotPos.current.y}px`;
    }
    if (ringRef.current) {
      ringRef.current.style.left = `${ringPos.current.x}px`;
      ringRef.current.style.top = `${ringPos.current.y}px`;
    }
    if (glowRef.current) {
      glowRef.current.style.left = `${glowPos.current.x}px`;
      glowRef.current.style.top = `${glowPos.current.y}px`;
    }

    rafRef.current = requestAnimationFrame(animateCursor);
  }, []);

  /* ── Start/stop cursor animation ── */
  useEffect(() => {
    const isFine = window.matchMedia?.('(pointer: fine)')?.matches;
    if (!isFine) return;

    rafRef.current = requestAnimationFrame(animateCursor);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animateCursor]);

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
        appEl?.classList.add('cursor-active');
      }
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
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
    };
  }, []);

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
