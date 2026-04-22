import React from 'react';
import { motion } from 'framer-motion';
import { Target, Clapperboard, Trophy } from 'lucide-react';

const overviewCards = [
  {
    title: 'Project Objective',
    icon: <Target size={20} />,
    body:
      'Design a 3-5 second hybrid logo reveal that merges 2D animation principles with 3D spatial depth to refresh the visual identity of WVSU-CICT.'
  },
  {
    title: 'Expected Output',
    icon: <Clapperboard size={20} />,
    body:
      'Produce a polished final video with intentional motion, sound, and compositing choices. The reveal should feel cinematic, readable, and brand-aware from first frame to final lockup.'
  },
  {
    title: 'What Strong Work Looks Like',
    icon: <Trophy size={20} />,
    body:
      'Top submissions present a clear concept, thoughtful pacing, dimensional integration, and a cohesive finish that makes the logo feel transformed rather than simply animated.'
  }
];

export const ProjectOverview: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Project Overview</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            This brief is not just about making the logo move. It is about translating identity into a short hybrid sequence
            with structure, atmosphere, and technical discipline.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {overviewCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card"
              style={{ padding: '2rem' }}
            >
              <div style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }}>{card.icon}</div>
              <h3 style={{ marginBottom: '0.75rem', fontSize: '1.1rem' }}>{card.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{card.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
