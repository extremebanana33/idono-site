import React, { useState } from 'react';

const demoFiles = [
  { name: 'mystery_landscape.png', type: 'IMAGE', size: '2.4 MB' },
  { name: 'unexpected_readme.txt', type: 'TEXT', size: '12 KB' },
  { name: 'midnight_clip.mp4', type: 'VIDEO', size: '18.7 MB' },
  { name: 'the_unknown_file.zip', type: 'ARCHIVE', size: '6.1 MB' },
  { name: 'purple_sunset.jpg', type: 'IMAGE', size: '3.2 MB' },
];

function point(angle, radius) {
  const radians = (angle * Math.PI) / 180;
  return { x: 160 + Math.cos(radians) * radius, y: 160 + Math.sin(radians) * radius };
}

function Wheel({ rotation, spinning }) {
  const slice = 360 / demoFiles.length;
  return (
    <div className="wheel-stage">
      <div className="pointer" />
      <svg
        className={spinning ? 'wheel spinning' : 'wheel'}
        style={{ transform: `rotate(${rotation}deg)` }}
        viewBox="0 0 320 320"
        role="img"
        aria-label="Roulette wheel"
      >
        <circle cx="160" cy="160" r="157" className="wheel-rim" />
        {demoFiles.map((file, index) => {
          const start = -90 + index * slice;
          const end = start + slice;
          const a = point(start, 150);
          const b = point(end, 150);
          const label = point(start + slice / 2, 98);
          return (
            <g key={file.name}>
              <path d={`M 160 160 L ${a.x} ${a.y} A 150 150 0 0 1 ${b.x} ${b.y} Z`} className={index % 2 ? 'wheel-slice light' : 'wheel-slice'} />
              <text x={label.x} y={label.y} className="wheel-label" textAnchor="middle" dominantBaseline="middle">{String(index + 1).padStart(2, '0')}</text>
            </g>
          );
        })}
        <circle cx="160" cy="160" r="31" className="wheel-hub" />
        <circle cx="160" cy="160" r="7" className="wheel-center" />
      </svg>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);

  function spin() {
    if (spinning) return;
    const index = Math.floor(Math.random() * demoFiles.length);
    const slice = 360 / demoFiles.length;
    const landingAngle = (index + 0.5) * slice;
    setSelected(null);
    setSpinning(true);
    setRotation(current => current + 360 * 6 + (360 - landingAngle));
    window.setTimeout(() => {
      setSelected(demoFiles[index]);
      setSpinning(false);
    }, 4300);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={event => { event.preventDefault(); setAdminOpen(false); }}>IDONO<span>ROULETTE</span></a>
        <button className="admin-button" onClick={() => setAdminOpen(value => !value)}> {adminOpen ? 'CLOSE' : 'ADMIN'} </button>
      </header>

      <main className="main-content">
        {adminOpen ? (
          <section className="admin-panel">
            <h1>Admin</h1>
            <p>File management is coming soon.</p>
          </section>
        ) : (
          <>
            <Wheel rotation={rotation} spinning={spinning} />
            <button className="spin-button" onClick={spin} disabled={spinning}>
              {spinning ? 'SPINNING' : 'SPIN'}
            </button>
            {selected && (
              <section className="result">
                <span>{selected.type} · {selected.size}</span>
                <strong>{selected.name}</strong>
                <small>Demo file — uploads aren't connected yet.</small>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
