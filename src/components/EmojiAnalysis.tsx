import React from 'react';
import { motion } from 'framer-motion';
import { EmojiStats } from '../types';

interface EmojiAnalysisProps {
  emojiUsage: Record<string, EmojiStats>;
}

const EmojiAnalysis: React.FC<EmojiAnalysisProps> = ({ emojiUsage }) => {
  const topEmojis = Object.entries(emojiUsage)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 15);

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
        Our Emojis
      </motion.h2>

      <div className="glass rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">Top Emoji Usage</h3>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
          {topEmojis.map(([emoji, stats], index) => (
            <motion.div
              key={emoji}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.2 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl mb-2">{emoji}</div>
              <div className="text-white text-lg font-bold">{stats.count}</div>
              <div className="text-white/70 text-sm">times</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default EmojiAnalysis;