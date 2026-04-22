import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer style={{ 
      padding: '4rem 2rem', 
      borderTop: '1px solid var(--glass-border)',
      background: 'rgba(0,0,0,0.5)',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h3 style={{ marginBottom: '2rem', fontSize: '1rem' }}>WVSU COLLEGE OF INFORMATION AND COMMUNICATIONS TECHNOLOGY</h3>
        
        <button
          onClick={() => document.getElementById('submission')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            background: 'transparent',
            border: '1px solid var(--accent-gold)',
            color: 'var(--accent-gold)',
            padding: '0.75rem 2rem',
            borderRadius: '8px',
            fontWeight: 600,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem'
          }}
        >
          VIEW SUBMISSION GUIDE
        </button>

        <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          For concerns, email{' '}
          <a href="mailto:mjsolidarios@wvsu.edu.ph" style={{ color: 'var(--accent-green)' }}>
            mjsolidarios@wvsu.edu.ph
          </a>
          .
        </p>
        
        <p style={{ marginTop: '3rem', color: 'var(--text-secondary)', fontSize: '0.7rem' }} className="mono">
          &copy; 2026 WEST VISAYAS STATE UNIVERSITY. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};
