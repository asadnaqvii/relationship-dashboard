import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../types';

interface WordAnalysisProps {
  wordFrequency: Record<string, number>;
  messagesBySender: Record<string, number>;
  messages: Message[];
}

const WordAnalysis: React.FC<WordAnalysisProps> = ({ wordFrequency }) => {
  const topWords = Object.entries(wordFrequency).slice(0, 20);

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
        Our Words
      </motion.h2>

      <div className="glass rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">Most Used Words</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {topWords.map(([word, count], index) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/10 rounded-xl p-4 text-center"
            >
              <div className="text-white font-bold text-lg">{word}</div>
              <div className="text-white/70 text-sm">{count} times</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WordAnalysis;