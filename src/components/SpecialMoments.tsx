import React from 'react';
import { motion } from 'framer-motion';
import { RelationshipMilestones, Message, ConversationDay } from '../types';

interface SpecialMomentsProps {
  milestones: RelationshipMilestones;
  firstILoveYou?: Message;
  longestDay: ConversationDay;
}

const SpecialMoments: React.FC<SpecialMomentsProps> = ({ milestones, firstILoveYou, longestDay }) => {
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
        Special Moments
      </motion.h2>

      <div className="space-y-6">
        {/* First Message */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-6"
        >
          <div className="flex items-center space-x-4">
            <div className="text-4xl">💌</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">First Message</h3>
              <p className="text-white/70">
                {new Date(milestones.firstMessage).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
          </div>
        </motion.div>

        {/* First I Love You */}
        {firstILoveYou && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-3xl p-6"
          >
            <div className="flex items-center space-x-4">
              <div className="text-4xl">❤️</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">First "I Love You"</h3>
                <p className="text-white/70">
                  {firstILoveYou.sender} said it first on{' '}
                  {firstILoveYou.timestamp.toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
                <p className="text-white/50 italic mt-2">"{firstILoveYou.content}"</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Longest Conversation Day */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-3xl p-6"
        >
          <div className="flex items-center space-x-4">
            <div className="text-4xl">💬</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">Longest Conversation</h3>
              <p className="text-white/70">
                {longestDay.messageCount} messages on{' '}
                {new Date(longestDay.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
              <p className="text-white/50">
                Talked for {longestDay.duration.toFixed(1)} hours straight!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Days Together */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-3xl p-6"
        >
          <div className="flex items-center space-x-4">
            <div className="text-4xl">📅</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">Journey Together</h3>
              <p className="text-white/70">
                {milestones.daysTogether} beautiful days and counting...
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SpecialMoments;