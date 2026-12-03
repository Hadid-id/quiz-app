import { ArrowRightIcon } from './Icons';

const TILES = [
  // Row 1
  { id: 'r1c1', label: 'A', bg: '#A5B8FB', textColor: '#1E2433' },
  { id: 'r1c2', label: '', bg: '#9FB3FA', textColor: '#1E2433' },
  { id: 'r1c3', label: '', bg: '#E4E9F4', textColor: '#1E2433' },
  { id: 'r1c4', label: 'B', bg: '#F7B776', textColor: '#1E2433' },
  // Row 2
  { id: 'r2c1', label: '', bg: '#E4E9F4', textColor: '#1E2433' },
  { id: 'r2c2', label: 'star', bg: '#2557F5', textColor: '#FFFFFF' },
  { id: 'r2c3', label: '', bg: '#E0E6F1', textColor: '#1E2433' },
  { id: 'r2c4', label: '', bg: '#F7B776', textColor: '#1E2433' },
  // Row 3
  { id: 'r3c1', label: 'C', bg: '#45DFC2', textColor: '#1E2433' },
  { id: 'r3c2', label: '', bg: '#E0E6F1', textColor: '#1E2433' },
  { id: 'r3c3', label: '', bg: '#F5A4CE', textColor: '#1E2433' },
  { id: 'r3c4', label: 'D', bg: '#F699C9', textColor: '#1E2433' },
];

export default function HeroBanner({ onCreateSession }) {
  return (
    <section className="hero-card">
      <div className="hero-content">
        <h1 className="hero-title">
          Ubah bab jadi
          <br />
          arena kelas
        </h1>

        <button type="button" className="hero-cta" onClick={onCreateSession}>
          <span>Buat sesi game</span>
          <span className="hero-cta-circle">
            <ArrowRightIcon size={15} color="#2557F5" />
          </span>
        </button>

        <div className="hero-grid-wrap" aria-hidden="true">
          <div className="hero-tile-grid">
            {TILES.map((tile) => (
              <div
                key={tile.id}
                className="hero-tile"
                style={{ backgroundColor: tile.bg, color: tile.textColor }}
              >
                {tile.label === 'star' ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
                    <polygon points="12 2.5 14.9 8.6 21.6 9.5 16.7 14.1 17.9 20.8 12 17.6 6.1 20.8 7.3 14.1 2.4 9.5 9.1 8.6 12 2.5" />
                  </svg>
                ) : (
                  tile.label
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
