import React from 'react';
import { motion } from 'framer-motion';

const stages = [
  {
    title: 'Concept Development',
    output: 'Moodboard + core idea statement',
    detail: 'Define the emotion, audience, and transformation logic behind the reveal before opening production software.'
  },
  {
    title: 'Pre-Production',
    output: 'Storyboard + animatic',
    detail: 'Plan timing, staging, camera movement, and major transitions so the final sequence has a readable structure.'
  },
  {
    title: 'Production',
    output: '2D and 3D asset creation',
    detail: 'Model, animate, and synchronize the 2D and 3D layers with consistent design language and timing.'
  },
  {
    title: 'Post-Production',
    output: 'Composite + audio pass + final export',
    detail: 'Refine the piece with sound, color, glow, motion blur, cleanup, and a proper final render review.'
  }
];

export const ProcessRequirements: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem', background: 'rgba(255,215,0,0.015)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Process Requirements</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            A strong final render is expected, but the process matters too. Your team should be able to show a clear development
            path from concept to submission.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '1.25rem' }}>
          {stages.map((stage, index) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card"
              style={{ padding: '1.5rem 1.75rem' }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1.5rem',
                  alignItems: 'start'
                }}
              >
                <div>
                  <p className="mono" style={{ color: 'var(--accent-green)', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                    STAGE {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 style={{ fontSize: '1rem' }}>{stage.title}</h3>
                </div>
                <div>
                  <p style={{ color: 'var(--accent-gold)', fontWeight: 600, marginBottom: '0.4rem' }}>{stage.output}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{stage.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
