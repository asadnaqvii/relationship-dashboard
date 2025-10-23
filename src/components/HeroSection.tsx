import React from 'react';
import { motion } from 'framer-motion';
import { RelationshipMilestones } from '../types';

interface HeroSectionProps {
  milestones: RelationshipMilestones | null;
}

const HeroSection: React.FC<HeroSectionProps> = ({ milestones }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center text-white max-w-4xl mx-auto"
    >
      {/* Title with romantic animation */}
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        className="text-5xl md:text-7xl font-romantic mb-6"
        style={{
          background: 'linear-gradient(135deg, #fff 0%, #ff9ce6 50%, #fff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 0 30px rgba(255, 156, 230, 0.5)',
        }}
      >
        Our Love Story
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-xl md:text-2xl mb-8 font-handwriting"
      >
        A journey through our messages, memories, and moments
      </motion.p>

      {/* Days together counter */}
      {milestones && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          className="glass rounded-3xl p-8 mb-8 inline-block"
        >
          <div className="text-6xl md:text-8xl font-bold mb-2 text-white animate-pulse-slow">
            {milestones.daysTogether}
          </div>
          <div className="text-lg md:text-xl">Days of Love</div>
          <div className="text-sm mt-2 opacity-75">
            Since {new Date(milestones.firstMessage).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </div>
        </motion.div>
      )}

      {/* Floating hearts animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
            }}
            animate={{
              y: -100,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            {['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)]}
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-white/70 text-sm mb-2">Scroll to explore</div>
        <svg
          className="w-6 h-6 mx-auto text-white/70"
          fill="none"
          strokeWidth="2"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default HeroSection;