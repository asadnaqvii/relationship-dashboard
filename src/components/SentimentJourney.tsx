import React from 'react';
import { motion } from 'framer-motion';
import { SentimentData } from '../types';

interface SentimentJourneyProps {
  sentimentData: SentimentData[];
}

const SentimentJourney: React.FC<SentimentJourneyProps> = ({ sentimentData }) => {
  const averageScore = sentimentData.reduce((acc, item) => acc + item.score, 0) / sentimentData.length;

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
        Our Emotional Journey
      </motion.h2>

      <div className="glass rounded-3xl p-8">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">
            {averageScore > 30 ? '😍' : averageScore > 0 ? '😊' : '😐'}
          </div>
          <div className="text-2xl font-bold text-white">
            Overall Sentiment Score
          </div>
          <div className="text-4xl font-bold text-white mt-2">
            {averageScore.toFixed(0)}% Positive
          </div>
        </div>

        <div className="text-center text-white/70">
          <p>Your conversations are overwhelmingly positive and filled with love!</p>
        </div>
      </div>
    </motion.div>
  );
};

export default SentimentJourney;