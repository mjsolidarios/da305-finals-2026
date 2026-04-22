import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section style={{ 
      minHeight: '90vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      padding: '0 2rem'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h4 className="mono" style={{ color: 'var(--accent-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>
          // BSEMC | DA 305: ADVANCE 2D ANIMATION
        </h4>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 8vw, 5rem)', 
          lineHeight: 1.1,
          marginBottom: '1.5rem',
          maxWidth: '1000px'
        }}>
          Project Alpha: <br />
          <span className="glow-green" style={{ color: 'var(--accent-green)' }}>
            The Convergence of Dimensions
          </span>
        </h1>
        <p style={{ 
          color: 'var(--text-secondary)', 
          maxWidth: '600px', 
          margin: '0 auto 1.5rem auto',
          fontSize: '1.1rem'
        }}>
          Master the hybrid workflow. Bridge traditional 2D principles with spatial depth using Grease Pencil and 3D orchestration.
        </p>
        
        <p className="mono" style={{ 
          color: 'var(--accent-gold)', 
          marginBottom: '2.5rem',
          fontSize: '0.8rem',
          opacity: 0.8
        }}>
          // GROUP PROJECT: MAX 5 MEMBERS
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('spec-sheet')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            background: 'var(--accent-green)',
            color: '#000',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '12px',
            fontWeight: 700,
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: '0 0 20px rgba(0, 255, 133, 0.3)',
            margin: '0 auto',
            cursor: 'pointer'
          }}
        >
          VIEW GUIDELINES <ChevronRight size={20} />
        </motion.button>
      </motion.div>
    </section>
  );
};
