import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Message } from '../types';

interface MessageViewerProps {
  messages: Message[];
}

const MessageViewer: React.FC<MessageViewerProps> = ({ messages }) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'love' | 'photos' | 'calls'>('all');

  // Group messages by date
  const messagesByDate = messages.reduce((acc, msg) => {
    const dateKey = msg.timestamp.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(msg);
    return acc;
  }, {} as Record<string, Message[]>);

  // Filter messages
  const filteredMessages = (dateMessages: Message[]) => {
    return dateMessages.filter(msg => {
      const matchesSearch = msg.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter =
        filterType === 'all' ||
        (filterType === 'love' && (msg.content.toLowerCase().includes('love') || msg.content.includes('❤'))) ||
        (filterType === 'photos' && msg.type === 'media') ||
        (filterType === 'calls' && msg.type === 'call');

      return matchesSearch && matchesFilter;
    });
  };

  // Get special messages
  const specialMessages = messages.filter(msg =>
    msg.content.toLowerCase().includes('i love you') ||
    msg.content.toLowerCase().includes('miss you') ||
    msg.content.toLowerCase().includes('anniversary') ||
    msg.content.includes('❤️') ||
    msg.content.includes('💕')
  ).slice(0, 10);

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
        Our Conversations
      </motion.h2>

      {/* Search and Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-3xl p-6 mb-8"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search messages... 💕"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all"
          />
          <div className="flex gap-2">
            {(['all', 'love', 'photos', 'calls'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-xl transition-all ${
                  filterType === type
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {type === 'all' ? '💬 All' :
                 type === 'love' ? '❤️ Love' :
                 type === 'photos' ? '📸 Photos' : '📞 Calls'}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Special Moments Carousel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl p-6 mb-8"
      >
        <h3 className="text-2xl font-bold text-white mb-4">💝 Special Moments</h3>
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          {specialMessages.map((msg, index) => (
            <motion.div
              key={`special-${index}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[300px] bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-4 border border-white/20"
            >
              <div className="text-sm text-white/70 mb-2">
                {msg.timestamp.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="text-white font-medium">{msg.sender}</div>
              <div className="text-white/90 mt-2 italic">"{msg.content}"</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Date Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-3xl p-6 mb-8"
      >
        <h3 className="text-2xl font-bold text-white mb-4">📅 Browse by Date</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.keys(messagesByDate).slice(-20).reverse().map((date, index) => (
            <motion.button
              key={date}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              onClick={() => setSelectedDate(date === selectedDate ? null : date)}
              className={`p-3 rounded-xl transition-all ${
                selectedDate === date
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              <div className="text-sm font-medium">{date}</div>
              <div className="text-xs opacity-75">{messagesByDate[date].length} messages</div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Message Display */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-3xl p-6 overflow-hidden"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-white">
                {selectedDate}
              </h3>
              <button
                onClick={() => setSelectedDate(null)}
                className="text-white/70 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
              {filteredMessages(messagesByDate[selectedDate]).map((msg, index) => (
                <motion.div
                  key={`${msg.id}-${index}`}
                  initial={{ opacity: 0, x: msg.sender === 'John' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${msg.sender === 'John' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl p-4 ${
                      msg.sender === 'John'
                        ? 'bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-400/30'
                        : 'bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-400/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white font-medium text-sm">{msg.sender}</span>
                      <span className="text-white/50 text-xs">
                        {msg.timestamp.toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true
                        })}
                      </span>
                    </div>

                    {msg.type === 'media' ? (
                      <div className="flex items-center gap-2 text-white/80">
                        <span className="text-2xl">📸</span>
                        <span>Photo</span>
                      </div>
                    ) : msg.type === 'call' ? (
                      <div className="flex items-center gap-2 text-white/80">
                        <span className="text-2xl">📞</span>
                        <span>{msg.content}</span>
                      </div>
                    ) : msg.type === 'share' ? (
                      <div className="flex items-center gap-2 text-white/80">
                        <span className="text-2xl">🔗</span>
                        <span className="italic">{msg.content}</span>
                      </div>
                    ) : (
                      <div className="text-white/90">{msg.content}</div>
                    )}

                    {msg.reactions && msg.reactions.length > 0 && (
                      <div className="flex gap-1 mt-2">
                        {msg.reactions.map((reaction, idx) => (
                          <span key={idx} className="text-lg" title={reaction.actor}>
                            {reaction.emoji}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 10px;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </motion.div>
  );
};

export default MessageViewer;