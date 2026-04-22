import React from 'react';
import { Monitor, Cpu, Clock, FileCode } from 'lucide-react';

const specs = [
  { label: 'RESOLUTION', value: '1920 X 1080 (FHD)', icon: <Monitor size={18} /> },
  { label: 'FRAMERATE', value: '24 FPS (STABLE)', icon: <Cpu size={18} /> },
  { label: 'DURATION', value: '03 – 05 SECONDS', icon: <Clock size={18} /> },
  { label: 'FORMAT', value: '.MP4 / H.264', icon: <FileCode size={18} /> }
];

export const SpecSheet: React.FC = () => {
  return (
    <section id="spec-sheet" style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>Technical Specifications</h2>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {specs.map((spec) => (
              <div key={spec.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--accent-green)' }}>{spec.icon}</div>
                <div>
                  <p className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{spec.label}</p>
                  <p className="mono" style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 500 }}>{spec.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
