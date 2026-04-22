import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Copyright, ShieldCheck, SwatchBook } from 'lucide-react';

const policies = [
  {
    title: 'Originality',
    icon: <ShieldCheck size={20} />,
    text: 'Your final reveal must present an original concept and execution. Referencing tutorials is allowed, but direct imitation of an existing reveal is not.'
  },
  {
    title: 'Asset Use',
    icon: <SwatchBook size={20} />,
    text: 'External textures, fonts, sound effects, and music may be used only when licensed properly and credited in the submission package.'
  },
  {
    title: 'Attribution',
    icon: <Copyright size={20} />,
    text: 'Every borrowed resource, including tutorials and inspiration links, should be cited clearly so the workflow remains transparent.'
  },
  {
    title: 'AI Assistance',
    icon: <Bot size={20} />,
    text: 'AI tools may support ideation or references only if permitted by the instructor. Any AI-assisted material should be disclosed and should not replace core animation work.'
  }
];

export const ProjectPolicies: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Rules and Policies</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '720px', margin: '0 auto' }}>
            Keep the project ambitious, but keep it ethical and well-documented. Professional presentation includes professional
            use of references, tools, and borrowed assets.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {policies.map((policy, index) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ color: 'var(--accent-green)', marginBottom: '1rem' }}>{policy.icon}</div>
              <h3 style={{ marginBottom: '0.7rem', fontSize: '1rem' }}>{policy.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{policy.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
