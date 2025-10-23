export interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'media' | 'call' | 'share';
  source: 'whatsapp' | 'instagram';
  reactions?: Reaction[];
  mediaUrl?: string;
  sharedLink?: string;
  callDuration?: number;
}

export interface Reaction {
  emoji: string;
  actor: string;
}

export interface ChatStatistics {
  totalMessages: number;
  messagesBySender: Record<string, number>;
  messagesOverTime: TimeSeriesData[];
  emojiUsage: Record<string, EmojiStats>;
  wordFrequency: Record<string, number>;
  responseTime: ResponseTimeData[];
  mostActiveHours: HourlyActivity[];
  mostActiveDays: DailyActivity[];
  sentiment: SentimentData[];
  firstMessage: Message;
  firstILoveYou?: Message;
  longestConversationDay: ConversationDay;
  sharedContent: SharedContentAnalysis;
  mediaCount: number;
  callCount: number;
  voiceMessageCount: number;
}

export interface EmojiStats {
  count: number;
  users: Record<string, number>;
}

export interface TimeSeriesData {
  date: string;
  count: number;
  sender?: string;
}

export interface ResponseTimeData {
  sender: string;
  averageResponseTime: number; // in minutes
  fastestResponse: number;
  slowestResponse: number;
}

export interface HourlyActivity {
  hour: number;
  count: number;
}

export interface DailyActivity {
  day: string;
  count: number;
}

export interface SentimentData {
  date: string;
  score: number;
  dominant: 'positive' | 'neutral' | 'negative';
}

export interface ConversationDay {
  date: string;
  messageCount: number;
  duration: number; // in hours
}

export interface SharedContentAnalysis {
  totalShares: number;
  sharesBySender: Record<string, number>;
  reelCount: number;
  postCount: number;
  topDomains: Array<{ domain: string; count: number }>;
  sharingPatterns: TimeSeriesData[];
  contentTypes: Record<string, number>;
}

export interface Photo {
  id: string;
  url: string;
  date: string;
  caption?: string;
  source: 'whatsapp' | 'instagram';
}

export interface RelationshipMilestones {
  firstMessage: Date;
  firstILoveYou?: Date;
  firstPhoto?: Date;
  firstCall?: Date;
  anniversaries: Date[];
  daysTogether: number;
}