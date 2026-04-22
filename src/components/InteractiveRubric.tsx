import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const criteria = [
  {
    tier: 'FOUNDATIONAL',
    desc: 'Meets basic project requirements.',
    features: ['Basic 3D modeling', 'Clear 2D animation', 'Correct specs', 'Functional reveal'],
    accent: 'var(--text-secondary)',
    highlight: false
  },
  {
    tier: 'INDUSTRY STANDARD',
    desc: 'Professional quality hybrid workflow.',
    features: ['Advanced lighting/depth', 'Seamless dimension sync', 'Custom FX & Particles', 'Narrative impact'],
    accent: 'var(--accent-green)',
    highlight: true
  },
  {
    tier: 'CREATIVE MASTER',
    desc: 'Exceptional artistic expression.',
    features: ['Cinematic storytelling', 'Complex custom assets', 'Innovative hybrid use', 'Emotional resonance'],
    accent: 'var(--accent-gold)',
    highlight: false
  }
];

export const InteractiveRubric: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Evaluation Rubric</h2>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {criteria.map((item) => (
            <motion.div
              key={item.tier}
              whileHover={{ y: -10 }}
              className="glass-card"
              style={{ 
                padding: '2.5rem',
                border: item.highlight ? `2px solid ${item.accent}` : '1px solid var(--glass-border)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {item.highlight && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: item.accent,
                  color: '#000',
                  padding: '2px 12px',
                  borderRadius: '20px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)'
                }}>
                  RECOMMENDED GOAL
                </div>
              )}
              <h3 style={{ color: item.accent, fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.tier}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>{item.desc}</p>
              
              <div style={{ marginTop: 'auto' }}>
                {item.features.map((feature) => (
                  <div key={feature} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <Check size={16} color={item.accent} />
                    <span style={{ fontSize: '0.9rem' }}>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
