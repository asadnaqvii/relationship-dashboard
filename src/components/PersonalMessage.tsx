import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PersonalMessage: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-4xl mx-auto text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-romantic text-white mb-12"
      >
        A Message For You
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl p-8 md:p-12 text-white"
      >
        {!isRevealed ? (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.button
              onClick={() => setIsRevealed(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-xl font-medium shadow-xl hover:shadow-2xl transition-all"
            >
              💌 Click to reveal your message
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <div className="text-6xl mb-6">💕</div>

            <p className="text-xl md:text-2xl font-handwriting leading-relaxed">
              My Dearest Love,
            </p>

            <p className="text-lg md:text-xl leading-relaxed">
              Every message, every emoji, every shared moment captured in this data tells our story -
              but numbers could never truly measure how much you mean to me.
            </p>

            <p className="text-lg md:text-xl leading-relaxed">
              You've made every day brighter, every challenge easier, and every joy multiplied.
              Looking at our journey through these messages reminds me how lucky I am to have you.
            </p>

            <p className="text-lg md:text-xl leading-relaxed">
              This dashboard is more than just data visualization - it's a celebration of us,
              of our love, and of all the beautiful moments we've shared and will continue to share.
            </p>

            <p className="text-lg md:text-xl leading-relaxed">
              Happy Birthday, my love! Here's to countless more messages, memories, and milestones together.
            </p>

            <p className="text-xl md:text-2xl font-handwriting mt-8">
              Forever and always yours,<br />
              [Your Name] ❤️
            </p>

            {/* Animated hearts */}
            <div className="flex justify-center space-x-2 mt-8">
              {['❤️', '💕', '💖', '💗', '💝'].map((heart, index) => (
                <motion.span
                  key={index}
                  className="text-3xl"
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    delay: index * 0.2,
                    repeat: Infinity,
                  }}
                >
                  {heart}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Customization note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-white/70 text-sm"
      >
        <p>💡 Tip: Edit this message in src/components/PersonalMessage.tsx to make it your own!</p>
      </motion.div>
    </motion.div>
  );
};

export default PersonalMessage;