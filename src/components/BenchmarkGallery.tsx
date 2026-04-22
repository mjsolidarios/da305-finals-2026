import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers3, Sparkles, Wand2 } from 'lucide-react';

const benchmarks = [
  {
    title: 'Foundational Benchmark',
    icon: <Layers3 size={20} />,
    focus: 'Readable reveal with clear timing',
    details: ['One strong idea', 'Simple but clean dimensional staging', 'Logo remains readable throughout']
  },
  {
    title: 'Recommended Benchmark',
    icon: <Sparkles size={20} />,
    focus: 'Hybrid motion with confident polish',
    details: ['2D and 3D layers feel designed together', 'Intentional camera or lighting choices', 'Sound and compositing enhance impact']
  },
  {
    title: 'Stretch Benchmark',
    icon: <Wand2 size={20} />,
    focus: 'Memorable concept with cinematic finish',
    details: ['Distinct narrative beat', 'Custom assets or sophisticated FX', 'Strong emotional or brand resonance']
  }
];

export const BenchmarkGallery: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Output Benchmarks</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            Use these benchmark profiles to judge scope and ambition before committing to an idea. The goal is not complexity for
            its own sake, but clarity, polish, and impact.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {benchmarks.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card"
              style={{ padding: '2rem' }}
            >
              <div style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }}>{item.icon}</div>
              <h3 style={{ marginBottom: '0.75rem', fontSize: '1.05rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--accent-green)', marginBottom: '1rem', fontWeight: 600 }}>{item.focus}</p>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {item.details.map((detail) => (
                  <div key={detail} style={{ display: 'flex', gap: '0.7rem' }}>
                    <ArrowUpRight size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{detail}</span>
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
