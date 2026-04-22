import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, MousePointer2, Layers, Zap } from 'lucide-react';

const tips = [
  {
    category: 'BLENDER (3D + GREASE PENCIL)',
    icon: <MousePointer2 size={20} />,
    items: [
      'Use the Draw Mode in Grease Pencil to sketch directly on 3D surfaces.',
      'Apply 3D Modifiers to your Grease Pencil objects for dynamic strokes.',
      'Master the Lattice modifier to deform 2D strokes in 3D space.'
    ]
  },
  {
    category: 'ADOBE ANIMATE (2D)',
    icon: <Zap size={20} />,
    items: [
      'Animate on 2s (every other frame) for a classic hand-drawn look.',
      'Use symbols for repeating elements to save time and file size.',
      'Export as PNG sequences to preserve transparency in post.'
    ]
  },
  {
    category: 'AFTER EFFECTS (COMP)',
    icon: <Layers size={20} />,
    items: [
      'Use Track Mattes for complex reveal transitions.',
      'Enable Motion Blur for a more natural, cinematic feel.',
      'Experiment with Glow and CC Lens for dimension-warping effects.'
    ]
  },
  {
    category: 'CORE ESSENTIALS',
    icon: <Lightbulb size={20} />,
    items: [
      'Follow the 12 Principles of Animation (especially Squash & Stretch).',
      'Sound design is 50% of the experience—sync your motion to audio.',
      'Start with a strong silhouette; clarity is key in logo reveals.'
    ]
  }
];

export const ProTips: React.FC = () => {
  return (
    <section id="pro-tips" style={{ padding: '6rem 2rem', background: 'rgba(0,255,133,0.01)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Pro Animation Tips</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Elevate your project from a basic render to a professional-grade cinematic experience.
          </p>
        </div>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2.5rem'
        }}>
          {tips.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: '2rem' }}
            >
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                marginBottom: '1.5rem',
                color: 'var(--accent-gold)'
              }}>
                {section.icon}
                <h3 className="mono" style={{ fontSize: '1rem', letterSpacing: '1px' }}>{section.category}</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {section.items.map((item, i) => (
                  <li key={i} style={{ 
                    display: 'flex', 
                    gap: '1rem', 
                    marginBottom: '1rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: '1.5'
                  }}>
                    <span style={{ color: 'var(--accent-green)' }}>▹</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
