import { useMemo } from 'react';

export default function Background() {
  const stars = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 120; i++) {
      const size = Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 2 : 3;
      arr.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size,
        duration: 2 + Math.random() * 5,
        delay: Math.random() * 5,
        minOp: 0.1 + Math.random() * 0.2,
        maxOp: 0.4 + Math.random() * 0.5,
      });
    }
    return arr;
  }, []);

  return (
    <>
      {/* Star Field */}
      <div className="star-field" aria-hidden="true">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              '--dur': `${s.duration}s`,
              '--min-op': s.minOp,
              '--max-op': s.maxOp,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Ambient Nebula Blobs */}
      <div className="nebula nebula--one" aria-hidden="true" />
      <div className="nebula nebula--two" aria-hidden="true" />
      <div className="nebula nebula--three" aria-hidden="true" />
    </>
  );
}
