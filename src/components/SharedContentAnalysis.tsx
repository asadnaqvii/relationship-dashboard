import React from 'react';
import { motion } from 'framer-motion';
import { SharedContentAnalysis as SharedContentType } from '../types';

interface SharedContentAnalysisProps {
  sharedContent: SharedContentType;
}

const SharedContentAnalysis: React.FC<SharedContentAnalysisProps> = ({ sharedContent }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-romantic text-white text-center mb-12"
      >
        What We Share
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-6 text-center"
        >
          <div className="text-4xl mb-3">🎬</div>
          <div className="text-3xl font-bold text-white">{sharedContent.reelCount}</div>
          <div className="text-white/70">Reels Shared</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-3xl p-6 text-center"
        >
          <div className="text-4xl mb-3">📸</div>
          <div className="text-3xl font-bold text-white">{sharedContent.postCount}</div>
          <div className="text-white/70">Posts Shared</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-3xl p-6 text-center"
        >
          <div className="text-4xl mb-3">🔗</div>
          <div className="text-3xl font-bold text-white">{sharedContent.totalShares}</div>
          <div className="text-white/70">Total Shares</div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-3xl p-6 mt-6"
      >
        <h3 className="text-xl font-bold text-white mb-4">Sharing Breakdown</h3>
        {Object.entries(sharedContent.sharesBySender).map(([sender, count]) => (
          <div key={sender} className="flex justify-between text-white mb-2">
            <span>{sender}</span>
            <span>{count} shares</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default SharedContentAnalysis;