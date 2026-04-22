import React from 'react';
import { motion } from 'framer-motion';
import { Box, Play, Sparkles } from 'lucide-react';

const tools = [
  { 
    name: 'BLENDER', 
    role: 'GREASE PENCIL + 3D', 
    desc: 'The hybrid core. Sketch in 3D space and build spatial environments.',
    icon: <Box size={24} color="var(--accent-gold)" />
  },
  { 
    name: 'ADOBE ANIMATE', 
    role: 'THE SOUL', 
    desc: 'Traditional animation flair and dynamic 2D FX.',
    icon: <Play size={24} color="var(--accent-gold)" />
  },
  { 
    name: 'AFTER EFFECTS', 
    role: 'THE FINAL POLISH', 
    desc: 'Compositing, color grading, and cinematic magic.',
    icon: <Sparkles size={24} color="var(--accent-gold)" />
  }
];

export const SoftwareStack: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ 
        maxWidth: '1000px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        {tools.map((tool, index) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="glass-card"
            style={{ padding: '2rem' }}
          >
            <div style={{ marginBottom: '1rem' }}>{tool.icon}</div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{tool.name}</h3>
            <h4 className="mono" style={{ color: 'var(--accent-green)', fontSize: '0.75rem', marginBottom: '1rem' }}>
              {tool.role}
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tool.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
