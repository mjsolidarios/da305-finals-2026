import React from 'react';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'Can we use only 2D or only 3D?',
    answer: 'No. The brief is built around hybrid execution, so the final reveal should show intentional integration of both 2D and 3D approaches.'
  },
  {
    question: 'Can we use premade assets or templates?',
    answer: 'Only if they are licensed properly, credited clearly, and do not replace the team’s core creative or animation work.'
  },
  {
    question: 'What if our export has audio or transparency issues?',
    answer: 'Check frame rate consistency, linked media paths, and export settings early. Render short test clips before committing to the final export.'
  },
  {
    question: 'Does sound design matter?',
    answer: 'Yes. Even a short reveal benefits from sound. Audio should reinforce timing and mood without overpowering the visual read.'
  }
];

export const Faq: React.FC = () => {
  return (
    <section style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>FAQ</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto' }}>
            The most common issues on projects like this usually come from scope, file management, and rushed exports. Handle
            those early.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {faqs.map((item, index) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="glass-card"
              style={{ padding: '1.4rem 1.5rem' }}
            >
              <h3 style={{ fontSize: '1rem', marginBottom: '0.55rem' }}>{item.question}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
