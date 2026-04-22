import React from 'react';
import { motion } from 'framer-motion';

const phases = [
  {
    id: '01',
    title: 'PRE-PRODUCTION',
    desc: 'Conceptualize, sketch, and storyboard the reveal sequence.'
  },
  {
    id: '02',
    title: 'PRODUCTION',
    desc: 'Model 3D assets, animate 2D layers, and synchronize dimensions.'
  },
  {
    id: '03',
    title: 'POST-PRODUCTION',
    desc: 'Composite in After Effects, add FX, and render the final cut.'
  }
];

export const WorkflowCards: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '3rem', textAlign: 'center' }}>The Workflow</h2>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ borderLeft: '2px solid var(--accent-gold)', paddingLeft: '1.5rem' }}
            >
              <h3 className="mono" style={{ color: 'var(--accent-gold)', fontSize: '2rem', marginBottom: '0.5rem' }}>
                {phase.id}
              </h3>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>{phase.title}</h4>
              <p style={{ color: 'var(--text-secondary)' }}>{phase.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
