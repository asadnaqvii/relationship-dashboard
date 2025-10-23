import { Message, Photo } from '../types';

// WhatsApp Parser
export function parseWhatsAppChat(text: string): Message[] {
  const messages: Message[] = [];

  // Updated regex to match WhatsApp export format
  const messageRegex = /\[(\d{2}\/\d{2}\/\d{4}),\s+(\d{2}:\d{2}:\d{2})\]\s+([^:]+):\s+(.*)/g;

  let match;
  let messageId = 0;

  while ((match = messageRegex.exec(text)) !== null) {
    const [, dateStr, timeStr, sender, content] = match;
    const [day, month, year] = dateStr.split('/');
    const [hours, minutes, seconds] = timeStr.split(':');

    const timestamp = new Date(
      parseInt(year),
      parseInt(month) - 1,
      parseInt(day),
      parseInt(hours),
      parseInt(minutes),
      parseInt(seconds)
    );

    let type: Message['type'] = 'text';
    let mediaUrl: string | undefined;

    if (content.includes('<Media omitted>')) {
      type = 'media';
      // Generate a placeholder media URL
      mediaUrl = `/data/media/IMG-${year}${month}${day}-WA${String(messageId).padStart(4, '0')}.jpg`;
    } else if (content.toLowerCase().includes('call')) {
      type = 'call';
    }

    messages.push({
      id: `wa-${messageId}`,
      sender: sender.trim(),
      content: content.trim(),
      timestamp,
      type,
      source: 'whatsapp',
      mediaUrl
    });

    messageId++;
  }

  return messages;
}

// Instagram Parser
export function parseInstagramMessages(jsonData: any): Message[] {
  const messages: Message[] = [];

  if (!jsonData.messages || !Array.isArray(jsonData.messages)) {
    console.error('Invalid Instagram data format');
    return messages;
  }

  jsonData.messages.forEach((msg: any, index: number) => {
    const timestamp = new Date(msg.timestamp_ms);
    let type: Message['type'] = 'text';
    let content = msg.content || '';
    let sharedLink: string | undefined;
    let mediaUrl: string | undefined;
    let callDuration: number | undefined;

    if (msg.type === 'Share' && msg.share) {
      type = 'share';
      sharedLink = msg.share.link;
      content = msg.share.share_text || 'Shared content';
    } else if (msg.type === 'Call') {
      type = 'call';
      callDuration = msg.call_duration;
      content = `Call (${Math.floor((callDuration || 0) / 60)} minutes)`;
    } else if (msg.photos && msg.photos.length > 0) {
      type = 'media';
      mediaUrl = msg.photos[0].uri;
      content = 'Photo';
    }

    const message: Message = {
      id: `ig-${index}`,
      sender: msg.sender_name,
      content,
      timestamp,
      type,
      source: 'instagram',
      sharedLink,
      mediaUrl,
      callDuration
    };

    if (msg.reactions && Array.isArray(msg.reactions)) {
      message.reactions = msg.reactions.map((r: any) => ({
        emoji: r.reaction,
        actor: r.actor
      }));
    }

    messages.push(message);
  });

  return messages;
}

// Parse photos from sample JSON
export function parsePhotos(photosData: any): Photo[] {
  if (!photosData || !photosData.photos) {
    return [];
  }

  return photosData.photos.map((photo: any) => ({
    id: photo.id,
    url: photo.url,
    date: photo.date,
    caption: photo.caption,
    source: photo.source
  }));
}

// Combine all messages from different sources
export function combineMessages(
  whatsappMessages: Message[],
  instagramMessages: Message[]
): Message[] {
  const allMessages = [...whatsappMessages, ...instagramMessages];

  // Sort by timestamp
  allMessages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  return allMessages;
}

// Extract sender names from messages
export function extractSenders(messages: Message[]): string[] {
  const senders = new Set<string>();
  messages.forEach(msg => senders.add(msg.sender));
  return Array.from(senders);
}