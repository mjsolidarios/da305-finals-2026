import React from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';

const resources = [
  {
    title: 'Ahmad Animation (Shorts)',
    desc: 'High-end hybrid animation inspiration and logo reveals.',
    url: 'https://www.youtube.com/@ahmad.animation/shorts',
    type: 'Inspiration'
  },
  {
    title: 'Blender Logo Reveal',
    desc: 'Creating a logo reveal animation in blender',
    url: 'https://youtu.be/wu_2JHpc3D0?list=PLcKvelOR1QjEU-PI9Wm3gCeCxgaxT7DJN',
    type: 'Tutorial'
  },
  {
    title: '3D Logo Animation for DoubleWay',
    desc: 'Logo animation for a company.',
    url: 'https://www.youtube.com/watch?v=V8PPe3KpWAI',
    type: 'Tutorial'
  },
  {
    title: '“Next Level” - Blender 3D with Grease Pencil Typography 👽🛸 ',
    desc: 'Typography in blender with grease pencil.',
    url: 'https://www.youtube.com/shorts/IojCpgWloWA',
    type: 'Inspiration'
  },
  {
    title: ' WVSU - CICT 3D Logo Animation by EMC 3A ',
    desc: 'Logo animation for the University.',
    url: 'https://www.youtube.com/watch?v=Kdpp_xh2h9I',
    type: 'Inspiration'
  }
];

export const Inspiration: React.FC = () => {
  return (
    <section id="inspiration" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Resource Gallery</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Curated inspiration and tutorials to help you master Project Alpha's hybrid workflow.
          </p>
        </div>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {resources.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5, borderColor: 'var(--accent-gold)' }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card"
              style={{ 
                padding: '1.5rem', 
                textDecoration: 'none', 
                color: 'inherit',
                display: 'block',
                border: '1px solid var(--glass-border)',
                transition: 'border-color 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <Play color="var(--accent-gold)" size={24} />
                <span className="mono" style={{ 
                  fontSize: '0.6rem', 
                  background: 'rgba(255,215,0,0.1)', 
                  color: 'var(--accent-gold)',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,215,0,0.2)'
                }}>
                  {item.type.toUpperCase()}
                </span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {item.title} <ExternalLink size={14} style={{ opacity: 0.5 }} />
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                {item.desc}
              </p>
            </motion.a>
          ))}
        </div>
        
        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <p className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            // KEEP EXPLORING THE CONVERGENCE
          </p>
        </div>
      </div>
    </section>
  );
};
