import React from 'react';
import { motion } from 'framer-motion';
import { AudioLines, FolderSync, Palette, Video } from 'lucide-react';

const roles = [
  {
    title: 'Creative Lead',
    icon: <Palette size={20} />,
    points: ['Defines concept and style direction', 'Approves boards and key frames']
  },
  {
    title: '2D / Motion Lead',
    icon: <Video size={20} />,
    points: ['Builds key 2D animation assets', 'Maintains timing and silhouette clarity']
  },
  {
    title: '3D / Technical Lead',
    icon: <FolderSync size={20} />,
    points: ['Handles modeling, staging, and scene organization', 'Prepares files for compositing']
  },
  {
    title: 'Post / Audio Lead',
    icon: <AudioLines size={20} />,
    points: ['Composites final sequence and sound', 'Checks export settings and delivery package']
  }
];

const workflowNotes = [
  'Assign naming conventions before production begins.',
  'Use version numbers for key exports and project files.',
  'Approve style frames early so 2D and 3D work do not drift apart.',
  'Keep all linked assets inside one shared project folder.'
];

export const TeamWorkflow: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem', background: 'rgba(0,255,133,0.015)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Suggested Team Workflow</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto' }}>
            Teams can have up to five members. Clear roles, shared naming rules, and regular review points will help the group
            ship one unified piece instead of several disconnected ideas.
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
          {roles.map((role, index) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }}>{role.icon}</div>
              <h3 style={{ marginBottom: '0.9rem', fontSize: '1rem' }}>{role.title}</h3>
              <div style={{ display: 'grid', gap: '0.7rem' }}>
                {role.points.map((point) => (
                  <p key={point} style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {point}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Team coordination essentials</h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {workflowNotes.map((note) => (
              <p key={note} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {note}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
