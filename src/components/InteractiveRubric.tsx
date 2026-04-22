import React from 'react';
import { motion } from 'framer-motion';
import { Check, Gauge } from 'lucide-react';

const criteria = [
  {
    criterion: 'Concept and Creative Direction',
    weight: '20%',
    desc: 'Strength of concept, identity fit, and visual intent.',
    features: ['Clear idea and mood', 'Purposeful visual language', 'Logo use feels meaningful'],
    accent: 'var(--accent-gold)'
  },
  {
    criterion: 'Animation and Timing',
    weight: '25%',
    desc: 'Quality of motion, pacing, and readability.',
    features: ['Strong staging and timing', 'Smooth motion arcs', 'Effective anticipation and payoff'],
    accent: 'var(--accent-green)'
  },
  {
    criterion: 'Hybrid Technical Execution',
    weight: '25%',
    desc: 'How successfully the project merges 2D and 3D workflows.',
    features: ['2D and 3D feel integrated', 'Scene construction supports the reveal', 'Compositing choices reinforce depth'],
    accent: 'var(--accent-green)'
  },
  {
    criterion: 'Polish and Presentation',
    weight: '15%',
    desc: 'Finishing quality of sound, compositing, export, and overall cohesion.',
    features: ['Intentional sound design', 'Clean final render', 'Professional delivery package'],
    accent: 'var(--accent-gold)'
  },
  {
    criterion: 'Process and Documentation',
    weight: '15%',
    desc: 'Evidence of planning, iteration, and workflow discipline.',
    features: ['Storyboard and style frames', 'Visible progress documentation', 'Clear file organization and credits'],
    accent: 'var(--text-secondary)'
  }
];

const performanceBands = [
  {
    title: 'Foundational',
    desc: 'Meets the brief with a complete submission and readable motion, but the hybrid workflow or polish remains basic.'
  },
  {
    title: 'Recommended Goal',
    desc: 'Shows strong planning, integrated 2D and 3D execution, and a polished presentation that feels professionally directed.'
  },
  {
    title: 'Stretch',
    desc: 'Adds memorable concept work, exceptional control of craft, and a final result that feels distinct, cinematic, and refined.'
  }
];

export const InteractiveRubric: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Evaluation Rubric</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto' }}>
            The rubric now reflects both the final artifact and the workflow behind it. Use the weightings to decide where your
            team should spend its effort.
          </p>
        </div>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {criteria.map((item) => (
            <motion.div
              key={item.criterion}
              whileHover={{ y: -10 }}
              className="glass-card"
              style={{ 
                padding: '2rem',
                border: `1px solid ${item.accent === 'var(--text-secondary)' ? 'var(--glass-border)' : item.accent}`,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                <Gauge size={18} color={item.accent === 'var(--text-secondary)' ? '#888888' : item.accent} />
                <span
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    color: item.accent === 'var(--text-secondary)' ? 'var(--text-secondary)' : item.accent,
                    border: `1px solid ${item.accent === 'var(--text-secondary)' ? 'var(--glass-border)' : item.accent}`
                  }}
                >
                  {item.weight}
                </span>
              </div>
              <h3 style={{ color: item.accent, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.criterion}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{item.desc}</p>
              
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

        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Performance bands</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem'
            }}
          >
            {performanceBands.map((band) => (
              <div key={band.title} style={{ padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
                <p style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem', fontWeight: 700 }}>{band.title}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{band.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
