import { useState } from 'react';
import { Archive, ArrowUpRight, FileImage, FileText, FileVideo, LockKeyhole, Play, Settings2, Sparkles, UploadCloud, Zap } from 'lucide-react';

const demoFiles = [
  { name: 'mystery_landscape.png', type: 'image', size: '2.4 MB', description: 'A little mystery from the image vault.' },
  { name: 'unexpected_readme.txt', type: 'text', size: '12 KB', description: 'A note from somewhere in the collection.' },
  { name: 'midnight_clip.mp4', type: 'video', size: '18.7 MB', description: 'A random clip waiting to be discovered.' },
  { name: 'the_unknown_file.zip', type: 'archive', size: '6.1 MB', description: 'You never know what is inside.' },
  { name: 'purple_sunset.jpg', type: 'image', size: '3.2 MB', description: 'A random image from the vault.' },
];

const icons = { image: FileImage, text: FileText, video: FileVideo, archive: Archive };

function App() {
  const [selected, setSelected] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [tab, setTab] = useState('roulette');

  function spin() {
    if (spinning) return;
    setSpinning(true);
    setSelected(null);
    window.setTimeout(() => {
      const next = demoFiles[Math.floor(Math.random() * demoFiles.length)];
      setSelected(next);
      setSpinning(false);
    }, 1250);
  }

  const SelectedIcon = selected ? icons[selected.type] : Sparkles;

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setTab('roulette')}>
          <span className="brand-mark"><Zap size={19} fill="currentColor" /></span>
          <span>IDONO<span className="brand-light">ROULETTE</span></span>
        </a>
        <nav className="nav-links">
          <button className={tab === 'roulette' ? 'nav-link active' : 'nav-link'} onClick={() => setTab('roulette')}>Roulette</button>
          <button className={tab === 'about' ? 'nav-link active' : 'nav-link'} onClick={() => setTab('about')}>About</button>
        </nav>
        <button className="admin-button" onClick={() => setTab('admin')}><LockKeyhole size={15} /> Admin</button>
      </header>

      <main className="main-content">
        {tab === 'roulette' && <>
          <div className="eyebrow"><span className="eyebrow-dot" /> THE RANDOM FILE EXPERIENCE</div>
          <h1>Feeling <span>lucky?</span></h1>
          <p className="subtitle">No clues. No picking. Just spin and see what turns up.</p>

          <section className="roulette-card">
            <div className="card-topline"><span><span className="live-dot" /> FILE DRAW</span><span className="demo-label">DEMO MODE</span></div>
            <div className={spinning ? 'result-window spinning' : 'result-window'}>
              <div className="result-orb"><SelectedIcon size={34} strokeWidth={1.6} /></div>
              <div className="result-copy">
                <span className="result-kicker">{spinning ? 'SEARCHING THE VAULT' : selected ? 'THE ROULETTE CHOSE' : 'YOUR NEXT DISCOVERY'}</span>
                <strong>{spinning ? 'Finding something...' : selected ? selected.name : '???'}</strong>
                <span className="result-description">{spinning ? 'Anything could be next.' : selected ? selected.description : 'Your next random file is one spin away.'}</span>
              </div>
              <Sparkles className="result-sparkle" size={20} />
            </div>
            {selected && <div className="file-meta"><span>{selected.type.toUpperCase()}</span><span>{selected.size}</span></div>}
            <button className="spin-button" onClick={spin} disabled={spinning}>
              <Play size={17} fill="currentColor" /> {spinning ? 'SPINNING...' : 'SPIN THE ROULETTE'}
            </button>
            <p className="spin-note">Every spin is a surprise.</p>
          </section>

          <div className="below-grid">
            <div className="info-tile"><span className="tile-icon"><Archive size={18} /></span><div><strong>A vault full of files</strong><p>Images, videos, documents, and more.</p></div></div>
            <div className="info-tile"><span className="tile-icon"><Sparkles size={18} /></span><div><strong>Always unexpected</strong><p>One click decides what you discover.</p></div></div>
          </div>
        </>}

        {tab === 'about' && <section className="simple-panel"><div className="panel-icon"><Sparkles /></div><h2>What's IDONO?</h2><p>IDONO Roulette is a simple place to discover random files from a shared collection. Hit spin and let chance pick your next discovery.</p><p className="muted">This is the first interface prototype. File storage and the live collection will be connected in the next setup step.</p></section>}

        {tab === 'admin' && <section className="simple-panel admin-panel"><div className="panel-icon"><Settings2 /></div><h2>Admin area</h2><p>The admin dashboard will let authorized admins upload, organize, and remove files from the roulette collection.</p><div className="planned-feature"><UploadCloud size={18} /><span>Upload and manage files</span><span className="coming-soon">COMING NEXT</span></div><p className="muted">Secure sign-in and protected file management still need to be connected. This preview does not accept uploads yet.</p></section>}
      </main>

      <footer className="footer"><span>© 2026 IDONO ROULETTE</span><span>MADE FOR THE UNEXPECTED <ArrowUpRight size={13} /></span></footer>
    </div>
  );
}

export default App;