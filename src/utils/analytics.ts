import {
  Message,
  ChatStatistics,
  TimeSeriesData,
  EmojiStats,
  ResponseTimeData,
  HourlyActivity,
  DailyActivity,
  SentimentData,
  ConversationDay,
  SharedContentAnalysis,
  RelationshipMilestones
} from '../types';

// Common words to filter out
const COMMON_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
  'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'must', 'can', 'could', 'i', 'you', 'he', 'she',
  'it', 'we', 'they', 'what', 'which', 'who', 'when', 'where', 'why', 'how',
  'this', 'that', 'these', 'those', 'am', 'is', 'are', 'was', 'were', 'been',
  'being', 'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing',
  'im', "i'm", "you're", 'your', 'my', 'me', 'so', 'just', 'too', 'also'
]);

// Emoji regex pattern
const EMOJI_REGEX = /[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F900}-\u{1F9FF}]|[\u{1FA70}-\u{1FAFF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]/gu;

export function analyzeChat(messages: Message[]): ChatStatistics {
  const stats: ChatStatistics = {
    totalMessages: messages.length,
    messagesBySender: {},
    messagesOverTime: [],
    emojiUsage: {},
    wordFrequency: {},
    responseTime: [],
    mostActiveHours: [],
    mostActiveDays: [],
    sentiment: [],
    firstMessage: messages[0],
    longestConversationDay: { date: '', messageCount: 0, duration: 0 },
    sharedContent: {
      totalShares: 0,
      sharesBySender: {},
      reelCount: 0,
      postCount: 0,
      topDomains: [],
      sharingPatterns: [],
      contentTypes: {}
    },
    mediaCount: 0,
    callCount: 0,
    voiceMessageCount: 0
  };

  if (messages.length === 0) return stats;

  // Count messages by sender
  messages.forEach(msg => {
    stats.messagesBySender[msg.sender] = (stats.messagesBySender[msg.sender] || 0) + 1;

    // Count media, calls, and voice messages
    if (msg.type === 'media') stats.mediaCount++;
    if (msg.type === 'call') stats.callCount++;
    if (msg.content.includes('.opus') || msg.content.includes('.m4a')) {
      stats.voiceMessageCount++;
    }

    // Analyze shared content
    if (msg.type === 'share' && msg.sharedLink) {
      stats.sharedContent.totalShares++;
      stats.sharedContent.sharesBySender[msg.sender] =
        (stats.sharedContent.sharesBySender[msg.sender] || 0) + 1;

      if (msg.sharedLink.includes('/reel/')) {
        stats.sharedContent.reelCount++;
      } else if (msg.sharedLink.includes('/p/')) {
        stats.sharedContent.postCount++;
      }
    }
  });

  // Analyze messages over time
  stats.messagesOverTime = getMessagesOverTime(messages);

  // Analyze emoji usage
  stats.emojiUsage = analyzeEmojis(messages);

  // Analyze word frequency
  stats.wordFrequency = analyzeWordFrequency(messages);

  // Analyze response times
  stats.responseTime = analyzeResponseTimes(messages);

  // Analyze activity patterns
  stats.mostActiveHours = analyzeHourlyActivity(messages);
  stats.mostActiveDays = analyzeDailyActivity(messages);

  // Analyze sentiment
  stats.sentiment = analyzeSentiment(messages);

  // Find first "I love you"
  stats.firstILoveYou = findFirstILoveYou(messages);

  // Find longest conversation day
  stats.longestConversationDay = findLongestConversationDay(messages);

  // Analyze sharing patterns
  stats.sharedContent.sharingPatterns = getSharesOverTime(messages);

  return stats;
}

function getMessagesOverTime(messages: Message[]): TimeSeriesData[] {
  const messagesByDate: Record<string, number> = {};

  messages.forEach(msg => {
    const dateKey = msg.timestamp.toISOString().split('T')[0];
    messagesByDate[dateKey] = (messagesByDate[dateKey] || 0) + 1;
  });

  return Object.entries(messagesByDate).map(([date, count]) => ({
    date,
    count
  }));
}

function getSharesOverTime(messages: Message[]): TimeSeriesData[] {
  const sharesByDate: Record<string, number> = {};

  messages.filter(msg => msg.type === 'share').forEach(msg => {
    const dateKey = msg.timestamp.toISOString().split('T')[0];
    sharesByDate[dateKey] = (sharesByDate[dateKey] || 0) + 1;
  });

  return Object.entries(sharesByDate).map(([date, count]) => ({
    date,
    count
  }));
}

function analyzeEmojis(messages: Message[]): Record<string, EmojiStats> {
  const emojiStats: Record<string, EmojiStats> = {};

  messages.forEach(msg => {
    const emojis = msg.content.match(EMOJI_REGEX) || [];

    emojis.forEach(emoji => {
      if (!emojiStats[emoji]) {
        emojiStats[emoji] = { count: 0, users: {} };
      }
      emojiStats[emoji].count++;
      emojiStats[emoji].users[msg.sender] = (emojiStats[emoji].users[msg.sender] || 0) + 1;
    });

    // Also count reaction emojis
    if (msg.reactions) {
      msg.reactions.forEach(reaction => {
        if (!emojiStats[reaction.emoji]) {
          emojiStats[reaction.emoji] = { count: 0, users: {} };
        }
        emojiStats[reaction.emoji].count++;
        emojiStats[reaction.emoji].users[reaction.actor] =
          (emojiStats[reaction.emoji].users[reaction.actor] || 0) + 1;
      });
    }
  });

  return emojiStats;
}

function analyzeWordFrequency(messages: Message[]): Record<string, number> {
  const wordFreq: Record<string, number> = {};

  messages.forEach(msg => {
    // Skip media and call messages
    if (msg.type === 'media' || msg.type === 'call') return;

    const words = msg.content
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2 && !COMMON_WORDS.has(word));

    words.forEach(word => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });
  });

  // Return top 50 words
  const sortedWords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50);

  return Object.fromEntries(sortedWords);
}

function analyzeResponseTimes(messages: Message[]): ResponseTimeData[] {
  const senders = Array.from(new Set(messages.map(m => m.sender)));
  const responseData: Record<string, number[]> = {};

  senders.forEach(sender => {
    responseData[sender] = [];
  });

  for (let i = 1; i < messages.length; i++) {
    const prevMsg = messages[i - 1];
    const currMsg = messages[i];

    // If different sender, it's a response
    if (prevMsg.sender !== currMsg.sender) {
      const responseTime = (currMsg.timestamp.getTime() - prevMsg.timestamp.getTime()) / (1000 * 60); // in minutes

      // Only count reasonable response times (< 24 hours)
      if (responseTime < 24 * 60) {
        responseData[currMsg.sender].push(responseTime);
      }
    }
  }

  return senders.map(sender => {
    const times = responseData[sender];
    if (times.length === 0) {
      return {
        sender,
        averageResponseTime: 0,
        fastestResponse: 0,
        slowestResponse: 0
      };
    }

    return {
      sender,
      averageResponseTime: times.reduce((a, b) => a + b, 0) / times.length,
      fastestResponse: Math.min(...times),
      slowestResponse: Math.max(...times)
    };
  });
}

function analyzeHourlyActivity(messages: Message[]): HourlyActivity[] {
  const hourlyCount: Record<number, number> = {};

  for (let i = 0; i < 24; i++) {
    hourlyCount[i] = 0;
  }

  messages.forEach(msg => {
    const hour = msg.timestamp.getHours();
    hourlyCount[hour]++;
  });

  return Object.entries(hourlyCount).map(([hour, count]) => ({
    hour: parseInt(hour),
    count
  }));
}

function analyzeDailyActivity(messages: Message[]): DailyActivity[] {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dailyCount: Record<string, number> = {};

  days.forEach(day => {
    dailyCount[day] = 0;
  });

  messages.forEach(msg => {
    const dayName = days[msg.timestamp.getDay()];
    dailyCount[dayName]++;
  });

  return days.map(day => ({
    day,
    count: dailyCount[day]
  }));
}

function analyzeSentiment(messages: Message[]): SentimentData[] {
  // Simple sentiment analysis based on keywords and emojis
  const positiveWords = ['love', 'happy', 'amazing', 'beautiful', 'perfect', 'wonderful', 'great', 'awesome', 'best', 'excited'];
  const negativeWords = ['sad', 'sorry', 'miss', 'bad', 'hate', 'angry', 'upset', 'worried', 'terrible', 'worst'];
  const positiveEmojis = ['❤️', '😍', '🥰', '😊', '😘', '💕', '💖', '🌹', '💑', '🎉'];
  const negativeEmojis = ['😢', '😭', '😞', '😔', '💔', '😠', '😤'];

  const sentimentByDate: Record<string, { positive: number; neutral: number; negative: number }> = {};

  messages.forEach(msg => {
    const dateKey = msg.timestamp.toISOString().split('T')[0];

    if (!sentimentByDate[dateKey]) {
      sentimentByDate[dateKey] = { positive: 0, neutral: 0, negative: 0 };
    }

    const content = msg.content.toLowerCase();
    let sentiment: 'positive' | 'neutral' | 'negative' = 'neutral';

    const hasPositive = positiveWords.some(word => content.includes(word)) ||
                        positiveEmojis.some(emoji => content.includes(emoji));
    const hasNegative = negativeWords.some(word => content.includes(word)) ||
                        negativeEmojis.some(emoji => content.includes(emoji));

    if (hasPositive && !hasNegative) {
      sentiment = 'positive';
    } else if (hasNegative && !hasPositive) {
      sentiment = 'negative';
    }

    sentimentByDate[dateKey][sentiment]++;
  });

  return Object.entries(sentimentByDate).map(([date, counts]) => {
    const total = counts.positive + counts.neutral + counts.negative;
    const score = ((counts.positive - counts.negative) / total) * 100;

    let dominant: 'positive' | 'neutral' | 'negative' = 'neutral';
    if (counts.positive > counts.neutral && counts.positive > counts.negative) {
      dominant = 'positive';
    } else if (counts.negative > counts.neutral && counts.negative > counts.positive) {
      dominant = 'negative';
    }

    return { date, score, dominant };
  });
}

function findFirstILoveYou(messages: Message[]): Message | undefined {
  return messages.find(msg =>
    msg.content.toLowerCase().includes('i love you') ||
    msg.content.toLowerCase().includes('love you')
  );
}

function findLongestConversationDay(messages: Message[]): ConversationDay {
  const messagesByDate: Record<string, Message[]> = {};

  messages.forEach(msg => {
    const dateKey = msg.timestamp.toISOString().split('T')[0];
    if (!messagesByDate[dateKey]) {
      messagesByDate[dateKey] = [];
    }
    messagesByDate[dateKey].push(msg);
  });

  let longestDay: ConversationDay = { date: '', messageCount: 0, duration: 0 };

  Object.entries(messagesByDate).forEach(([date, dayMessages]) => {
    if (dayMessages.length > longestDay.messageCount) {
      const firstMsg = dayMessages[0];
      const lastMsg = dayMessages[dayMessages.length - 1];
      const duration = (lastMsg.timestamp.getTime() - firstMsg.timestamp.getTime()) / (1000 * 60 * 60); // in hours

      longestDay = {
        date,
        messageCount: dayMessages.length,
        duration
      };
    }
  });

  return longestDay;
}

export function calculateMilestones(messages: Message[]): RelationshipMilestones {
  const firstMessage = messages[0];
  const firstILoveYou = findFirstILoveYou(messages);
  const firstPhoto = messages.find(msg => msg.type === 'media');
  const firstCall = messages.find(msg => msg.type === 'call');

  const daysTogether = Math.floor(
    (new Date().getTime() - firstMessage.timestamp.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Calculate monthly anniversaries
  const anniversaries: Date[] = [];
  const startDate = new Date(firstMessage.timestamp);
  const today = new Date();

  let currentAnniversary = new Date(startDate);
  while (currentAnniversary <= today) {
    anniversaries.push(new Date(currentAnniversary));
    currentAnniversary.setMonth(currentAnniversary.getMonth() + 1);
  }

  return {
    firstMessage: firstMessage.timestamp,
    firstILoveYou: firstILoveYou?.timestamp,
    firstPhoto: firstPhoto?.timestamp,
    firstCall: firstCall?.timestamp,
    anniversaries,
    daysTogether
  };
}