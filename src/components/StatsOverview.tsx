import React from 'react';
import { motion } from 'framer-motion';
import { ChatStatistics, RelationshipMilestones } from '../types';

interface StatsOverviewProps {
  statistics: ChatStatistics;
  milestones: RelationshipMilestones;
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ statistics, milestones }) => {
  const senders = Object.keys(statistics.messagesBySender);
  const totalMessages = statistics.totalMessages;

  const statsCards = [
    {
      icon: '💌',
      value: totalMessages.toLocaleString(),
      label: 'Total Messages',
      color: 'from-pink-400 to-pink-600'
    },
    {
      icon: '📸',
      value: statistics.mediaCount.toLocaleString(),
      label: 'Photos Shared',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: '📞',
      value: statistics.callCount.toLocaleString(),
      label: 'Calls Made',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: '🎵',
      value: statistics.voiceMessageCount.toLocaleString(),
      label: 'Voice Messages',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: '💝',
      value: Object.keys(statistics.emojiUsage).length.toLocaleString(),
      label: 'Unique Emojis',
      color: 'from-yellow-400 to-yellow-600'
    },
    {
      icon: '📅',
      value: milestones.daysTogether.toLocaleString(),
      label: 'Days Together',
      color: 'from-red-400 to-red-600'
    }
  ];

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
        Our Numbers
      </motion.h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass rounded-2xl p-6 text-white text-center cursor-pointer"
          >
            <div className="text-5xl mb-3">{stat.icon}</div>
            <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.value}
            </div>
            <div className="text-sm opacity-90 mt-2">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Message Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-3xl p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-6 text-center">Message Balance</h3>

        <div className="space-y-4">
          {senders.map((sender, index) => {
            const percentage = (statistics.messagesBySender[sender] / totalMessages) * 100;
            return (
              <div key={sender} className="relative">
                <div className="flex justify-between text-white mb-2">
                  <span className="font-medium">{sender}</span>
                  <span>{statistics.messagesBySender[sender].toLocaleString()} messages</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-8 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                    className={`h-full bg-gradient-to-r ${
                      index === 0 ? 'from-pink-400 to-pink-600' : 'from-purple-400 to-purple-600'
                    } flex items-center justify-end pr-3`}
                  >
                    <span className="text-sm font-bold text-white">
                      {percentage.toFixed(1)}%
                    </span>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fun comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 text-center text-white"
        >
          <p className="text-lg">
            {senders[0]} is {Math.abs(((statistics.messagesBySender[senders[0]] - statistics.messagesBySender[senders[1]]) / statistics.messagesBySender[senders[1]]) * 100).toFixed(0)}%
            {statistics.messagesBySender[senders[0]] > statistics.messagesBySender[senders[1]] ? ' more' : ' less'} talkative!
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default StatsOverview;