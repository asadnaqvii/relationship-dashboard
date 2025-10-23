import React from 'react';
import { motion } from 'framer-motion';
import { HourlyActivity, DailyActivity, ResponseTimeData } from '../types';

interface ActivityPatternsProps {
  hourlyActivity: HourlyActivity[];
  dailyActivity: DailyActivity[];
  responseTime: ResponseTimeData[];
}

const ActivityPatterns: React.FC<ActivityPatternsProps> = ({ hourlyActivity, dailyActivity, responseTime }) => {
  const peakHour = hourlyActivity.reduce((max, item) => item.count > max.count ? item : max, hourlyActivity[0]);
  const peakDay = dailyActivity.reduce((max, item) => item.count > max.count ? item : max, dailyActivity[0]);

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
        Our Patterns
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Peak Hour */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-3xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-4">Peak Chat Hour</h3>
          <div className="text-center">
            <div className="text-5xl mb-2">🕐</div>
            <div className="text-3xl font-bold text-white">
              {peakHour?.hour || 0}:00
            </div>
            <div className="text-white/70">
              {peakHour?.count || 0} messages
            </div>
          </div>
        </motion.div>

        {/* Peak Day */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-3xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-4">Most Active Day</h3>
          <div className="text-center">
            <div className="text-5xl mb-2">📅</div>
            <div className="text-3xl font-bold text-white">
              {peakDay?.day || 'N/A'}
            </div>
            <div className="text-white/70">
              {peakDay?.count || 0} messages
            </div>
          </div>
        </motion.div>

        {/* Response Times */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-3xl p-6 md:col-span-2"
        >
          <h3 className="text-xl font-bold text-white mb-4">Response Times</h3>
          <div className="space-y-3">
            {responseTime.map((data, index) => (
              <div key={data.sender} className="flex justify-between items-center">
                <span className="text-white font-medium">{data.sender}</span>
                <span className="text-white/70">
                  Avg: {Math.round(data.averageResponseTime)} min
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ActivityPatterns;