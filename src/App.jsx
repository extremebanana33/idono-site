import React, { useState } from 'react';

const demoFiles = [
  { name: 'mystery_landscape.png', type: 'IMAGE', size: '2.4 MB', preview: 'https://picsum.photos/seed/idono-landscape/320/220' },
  { name: 'unexpected_readme.txt', type: 'TEXT', size: '12 KB', preview: 'https://picsum.photos/seed/idono-notes/320/220' },
  { name: 'midnight_clip.mp4', type: 'VIDEO', size: '18.7 MB', preview: 'https://picsum.photos/seed/idono-midnight/320/220' },
  { name: 'the_unknown_file.zip', type: 'ARCHIVE', size: '6.1 MB', preview: 'https://picsum.photos/seed/idono-archive/320/220' },
  { name: 'purple_sunset.jpg', type: 'IMAGE', size: '3.2 MB', preview: 'https://picsum.photos/seed/idono-sunset/320/220' },
];

const CARD_WIDTH = 156;
const REPEATS = 8;

function RouletteStrip({ position, spinning, onTransitionEnd }) {
  const files = Array.from({ length: REPEATS }, (_, cycle) =>
    demoFiles.map((file, index) => ({ ...file, key: `${cycle}-${index}` }))
  ).flat();

  return (
    <section className="roulette-area" aria-label="File roulette">
      <div className="roulette-window">
        <div className="center-marker"><span /></div>
        <div
          className={`roulette-track ${spinning ? 'moving' : ''}`}
          style={{ transform: `translateX(calc(50% - 72px - ${position * CARD_WIDTH}px))` }}
          onTransitionEnd={onTransitionEnd}
        >
          {files.map((file) => (
            <article className="file-card" key={file.key}>
              <div className="file-preview">
                <img src={file.preview} alt="" draggable="false" />
                <span className="file-type">{file.type}</span>
              </div>
              <div className="file-name">{file.name}</div>
            </article>
          ))}
        </div>
      </div>
      <div className="roulette-caption">THE NEXT FILE IS ANYONE'S GUESS</div>
    </section>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [position, setPosition] = useState(2 * demoFiles.length);
  const [adminOpen, setAdminOpen] = useState(false);

  function spin() {
    if (spinning) return;
    const index = Math.floor(Math.random() * demoFiles.length);
    setSelected(null);
    setSpinning(true);
    setPosition(5 * demoFiles.length + index);

    window.setTimeout(() => {
      setSelected(demoFiles[index]);
      setSpinning(false);
      setPosition(2 * demoFiles.length + index);
    }, 5200);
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
            <div className="intro">
              <p className="eyebrow">RANDOM FILE SELECTOR</p>
              <h1>What's next?</h1>
              <p className="intro-copy">Spin the strip and see what you get.</p>
            </div>
            <RouletteStrip position={position} spinning={spinning} />
            <button className="spin-button" onClick={spin} disabled={spinning}>
              {spinning ? 'SPINNING...' : 'SPIN'}
            </button>
            {selected && (
              <section className="result">
                <img src={selected.preview} alt="" />
                <div className="result-details">
                  <span>{selected.type} · {selected.size}</span>
                  <strong>{selected.name}</strong>
                  <small>Demo preview — real file uploads aren't connected yet.</small>
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
