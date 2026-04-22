import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, FileArchive, Film, FolderKanban, PenTool } from 'lucide-react';

const deliverables = [
  {
    title: 'Final Render',
    icon: <Film size={20} />,
    required: 'Required',
    detail: 'Submit one 1920x1080 H.264 MP4 export lasting 3-5 seconds with final audio.'
  },
  {
    title: 'Source Files',
    icon: <FileArchive size={20} />,
    required: 'Required',
    detail: 'Include editable Blender, Adobe Animate, After Effects, and linked asset files organized in one clean folder.'
  },
  {
    title: 'Storyboard + Style Frames',
    icon: <PenTool size={20} />,
    required: 'Required',
    detail: 'Show the idea before production through boards, key frames, and visual direction references.'
  },
  {
    title: 'Process Documentation',
    icon: <FolderKanban size={20} />,
    required: 'Required',
    detail: 'Provide progress screenshots or short captures from concept, production, and post-production.'
  }
];

const checklist = [
  'Credits and references sheet for tutorials, fonts, music, textures, and external assets',
  'Consistent file naming, versioning, and folder structure for all submitted materials',
  'A short note identifying each member’s contribution to the final piece'
];

export const Deliverables: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Required Deliverables</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto' }}>
            Treat the project like a professional handoff: submit the polished final piece and the evidence that shows how the
            team developed it.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2rem'
          }}
        >
          {deliverables.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ color: 'var(--accent-green)', marginBottom: '1rem' }}>{item.icon}</div>
              <div
                className="mono"
                style={{
                  display: 'inline-block',
                  padding: '0.2rem 0.55rem',
                  marginBottom: '0.75rem',
                  borderRadius: '999px',
                  fontSize: '0.7rem',
                  background: 'rgba(0,255,133,0.08)',
                  color: 'var(--accent-green)',
                  border: '1px solid rgba(0,255,133,0.18)'
                }}
              >
                {item.required.toUpperCase()}
              </div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.65rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Submission checklist</h3>
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {checklist.map((item) => (
              <div key={item} style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <CheckSquare size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
