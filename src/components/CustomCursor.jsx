import { useState, useEffect, useCallback } from 'react';

export default function CustomCursor({ dotRef, ringRef, glowRef }) {
  const [clickSparks, setClickSparks] = useState([]);

  /* ── Stardust sparkles on click ── */
  const createSparks = () => {
    const out = [];
    const colors = ['#00F5D4', '#9945FF', '#3A86FF', '#FF6B6B', '#FFD166', '#ffffff'];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const rad = (i * (360 / count) + (Math.random() * 16 - 8)) * (Math.PI / 180);
      const dist = 35 + Math.random() * 65;
      out.push({
        id: i,
        tx: Math.cos(rad) * dist,
        ty: Math.sin(rad) * dist,
        color: colors[i % colors.length],
        size: 2.5 + Math.random() * 3.5,
        duration: 0.55 + Math.random() * 0.25,
      });
    }
    return out;
  };

  const handlePointerDown = useCallback((e) => {
    if (e.clientX < 1 || e.clientY < 1) return;
    if (e.button !== 0) return;

    setClickSparks((p) => [
      ...p.slice(-5),
      {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        particles: createSparks(),
      },
    ]);

    if (dotRef.current) {
      dotRef.current.classList.add('cursor-clicked');
      setTimeout(() => dotRef.current?.classList.remove('cursor-clicked'), 200);
    }
    if (ringRef.current) {
      ringRef.current.classList.add('cursor-clicked');
      setTimeout(() => ringRef.current?.classList.remove('cursor-clicked'), 250);
    }
  }, [dotRef, ringRef]);

  useEffect(() => {
    if (!clickSparks.length) return;
    const t = setTimeout(() => setClickSparks((p) => p.slice(1)), 850);
    return () => clearTimeout(t);
  }, [clickSparks]);

  useEffect(() => {
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [handlePointerDown]);

  return (
    <>
      {/* ── Click Sparkles Burst Only (No Circle Waves) ── */}
      {clickSparks.map((spark) => (
        <div
          key={spark.id}
          aria-hidden="true"
          style={{
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 99999,
            top: spark.y,
            left: spark.x,
            width: 0,
            height: 0,
          }}
        >
          {spark.particles.map((p) => (
            <span
              key={p.id}
              className="stardust-particle"
              style={{
                '--tx': `${p.tx}px`,
                '--ty': `${p.ty}px`,
                '--p-color': p.color,
                '--p-size': `${p.size}px`,
                '--p-dur': `${p.duration}s`,
              }}
            />
          ))}
        </div>
      ))}

      {/* ── Central Target Dot ── */}
      <div className="cursor-dot" ref={dotRef}>
        <div className="cursor-dot-inner" />
      </div>

      {/* ── Target Reticle with Crosshairs & Orbital Ring ── */}
      <div className="cursor-ring" ref={ringRef}>
        <span className="reticle-tick reticle-tick--top" />
        <span className="reticle-tick reticle-tick--right" />
        <span className="reticle-tick reticle-tick--bottom" />
        <span className="reticle-tick reticle-tick--left" />
        <div className="reticle-orbit-ring" />
      </div>

      {/* ── Ambient Trailing Glow ── */}
      <div className="cursor-glow" ref={glowRef} />
    </>
  );
}
