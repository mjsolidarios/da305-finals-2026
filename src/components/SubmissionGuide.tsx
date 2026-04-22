import React from 'react';
import { CheckCircle2, Clock3, Link2, Mail, Package } from 'lucide-react';

const submissionItems = [
  'Final MP4 export has the correct duration, frame rate, and resolution',
  'All editable source files and linked assets are included and open correctly',
  'Storyboard, style frames, and process screenshots are packaged with the project',
  'References, credits, and member contributions are documented clearly'
];

export const SubmissionGuide: React.FC = () => {
  return (
    <section id="submission" style={{ padding: '4rem 2rem 6rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Submission Guide</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto' }}>
              Submit the final piece only when the creative work and the supporting files are both organized. Presentation and
              completeness count.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}
          >
            <div style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <Clock3 size={18} color="var(--accent-gold)" style={{ marginBottom: '0.7rem' }} />
              <p className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', marginBottom: '0.35rem' }}>
                DEADLINE
              </p>
              <p>To be announced by the instructor</p>
            </div>
            <div style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <Link2 size={18} color="var(--accent-gold)" style={{ marginBottom: '0.7rem' }} />
              <p className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', marginBottom: '0.35rem' }}>
                PORTAL / LINK
              </p>
              <p>Instructor-provided submission channel</p>
            </div>
            <div style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <Package size={18} color="var(--accent-gold)" style={{ marginBottom: '0.7rem' }} />
              <p className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', marginBottom: '0.35rem' }}>
                PACKAGE FORMAT
              </p>
              <p>One organized folder or archive with all required deliverables</p>
            </div>
            <div style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <Mail size={18} color="var(--accent-gold)" style={{ marginBottom: '0.7rem' }} />
              <p className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', marginBottom: '0.35rem' }}>
                CONCERNS / SUPPORT
              </p>
              <a href="mailto:mjsolidarios@wvsu.edu.ph" style={{ color: 'var(--accent-green)' }}>
                mjsolidarios@wvsu.edu.ph
              </a>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {submissionItems.map((item) => (
              <div key={item} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={18} color="var(--accent-green)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
