import type { Chat, Message } from '../types';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const now = Date.now();

const colors = [
  'linear-gradient(135deg, #ff885e, #ff516a)',
  'linear-gradient(135deg, #ffcd6a, #ffa85c)',
  'linear-gradient(135deg, #82b1ff, #665fff)',
  'linear-gradient(135deg, #a0de7e, #54cb68)',
  'linear-gradient(135deg, #53edd6, #28c9b7)',
  'linear-gradient(135deg, #72d5fd, #2a9ef1)',
  'linear-gradient(135deg, #e0a2f3, #d669ed)',
];

export const CURRENT_USER_ID = 'me';

export const initialChats: Chat[] = [
  {
    id: 'saved',
    title: 'Saved Messages',
    avatarColor: 'linear-gradient(135deg, #6ec1f4, #2a9ef1)',
    initials: 'SM',
    lastMessagePreview: 'Notes for the meeting tomorrow',
    lastMessageTime: now - 5 * 60 * 1000,
    unreadCount: 0,
    pinned: true,
    type: 'saved',
  },
  {
    id: 'durov',
    title: 'Pavel Durov',
    avatarColor: colors[2],
    initials: 'PD',
    lastMessagePreview: 'TON network updates are live!',
    lastMessageTime: now - 12 * 60 * 1000,
    unreadCount: 2,
    online: true,
    type: 'private',
    isVerified: true,
    status: 'last seen recently',
  },
  {
    id: 'tg-news',
    title: 'Telegram News',
    avatarColor: colors[5],
    initials: 'TN',
    lastMessagePreview: 'Channel: New features rolled out today',
    lastMessageTime: now - 2 * HOUR,
    unreadCount: 12,
    pinned: true,
    type: 'channel',
    isVerified: true,
    membersCount: 12_400_000,
  },
  {
    id: 'frontend-team',
    title: 'Frontend Team',
    avatarColor: colors[3],
    initials: 'FT',
    lastMessagePreview: 'Anna: pushed the new build to staging',
    lastMessageTime: now - 35 * 60 * 1000,
    unreadCount: 5,
    type: 'group',
    membersCount: 14,
  },
  {
    id: 'mom',
    title: 'Mom',
    avatarColor: colors[0],
    initials: 'M',
    lastMessagePreview: 'Don\u2019t forget to call grandma \uD83D\uDC9B',
    lastMessageTime: now - 4 * HOUR,
    unreadCount: 0,
    type: 'private',
    status: 'online',
    online: true,
  },
  {
    id: 'designers',
    title: 'Designers',
    avatarColor: colors[6],
    initials: 'D',
    lastMessagePreview: 'Mike: new icon set in Figma',
    lastMessageTime: now - DAY,
    unreadCount: 0,
    type: 'group',
    membersCount: 8,
    muted: true,
  },
  {
    id: 'bot-weather',
    title: 'Weather Bot',
    avatarColor: colors[4],
    initials: 'WB',
    lastMessagePreview: 'Tomorrow: sunny, +22\u00B0C',
    lastMessageTime: now - 6 * HOUR,
    unreadCount: 0,
    type: 'bot',
  },
  {
    id: 'alex',
    title: 'Alex Petrov',
    avatarColor: colors[1],
    initials: 'AP',
    lastMessagePreview: 'You: see you tomorrow!',
    lastMessageTime: now - 2 * DAY,
    unreadCount: 0,
    type: 'private',
    status: 'last seen 2 days ago',
  },
  {
    id: 'crypto',
    title: 'Crypto Talks',
    avatarColor: colors[5],
    initials: 'CT',
    lastMessagePreview: 'Ivan: BTC just broke 100k again',
    lastMessageTime: now - 3 * DAY,
    unreadCount: 0,
    type: 'group',
    membersCount: 412,
    muted: true,
  },
];

export const initialMessages: Message[] = [
  // Saved Messages
  { id: 'm-s1', chatId: 'saved', authorId: CURRENT_USER_ID, text: 'TODO: ship the clone today', timestamp: now - DAY, outgoing: true, status: 'read' },
  { id: 'm-s2', chatId: 'saved', authorId: CURRENT_USER_ID, text: 'Notes for the meeting tomorrow', timestamp: now - 5 * 60 * 1000, outgoing: true, status: 'read' },

  // Pavel Durov
  { id: 'm-d1', chatId: 'durov', authorId: 'durov', text: 'Hey! Are you trying out the new Telegram Web?', timestamp: now - 30 * 60 * 1000, outgoing: false },
  { id: 'm-d2', chatId: 'durov', authorId: CURRENT_USER_ID, text: 'Just built a clone of it actually \uD83D\uDE00', timestamp: now - 25 * 60 * 1000, outgoing: true, status: 'read' },
  { id: 'm-d3', chatId: 'durov', authorId: 'durov', text: 'TON network updates are live!', timestamp: now - 12 * 60 * 1000, outgoing: false },
  { id: 'm-d4', chatId: 'durov', authorId: 'durov', text: 'Check it out when you have a sec.', timestamp: now - 12 * 60 * 1000, outgoing: false },

  // Telegram News (channel)
  { id: 'm-n1', chatId: 'tg-news', authorId: 'tg-news', text: 'Telegram passed 1 billion monthly active users.', timestamp: now - 5 * HOUR, outgoing: false },
  { id: 'm-n2', chatId: 'tg-news', authorId: 'tg-news', text: 'New features rolled out today: stories on web, paid reactions, improved folders.', timestamp: now - 2 * HOUR, outgoing: false },

  // Frontend team
  { id: 'm-f1', chatId: 'frontend-team', authorId: 'anna', text: 'Morning! Did anyone review my PR?', timestamp: now - 3 * HOUR, outgoing: false },
  { id: 'm-f2', chatId: 'frontend-team', authorId: 'mike', text: 'On it now \uD83D\uDC40', timestamp: now - 2 * HOUR, outgoing: false },
  { id: 'm-f3', chatId: 'frontend-team', authorId: CURRENT_USER_ID, text: 'Looks clean, approving.', timestamp: now - 90 * 60 * 1000, outgoing: true, status: 'read' },
  { id: 'm-f4', chatId: 'frontend-team', authorId: 'anna', text: 'pushed the new build to staging', timestamp: now - 35 * 60 * 1000, outgoing: false },

  // Mom
  { id: 'm-mo1', chatId: 'mom', authorId: 'mom', text: 'How are you, sweetie?', timestamp: now - 6 * HOUR, outgoing: false },
  { id: 'm-mo2', chatId: 'mom', authorId: CURRENT_USER_ID, text: 'All good mom, busy week!', timestamp: now - 5 * HOUR, outgoing: true, status: 'read' },
  { id: 'm-mo3', chatId: 'mom', authorId: 'mom', text: 'Don\u2019t forget to call grandma \uD83D\uDC9B', timestamp: now - 4 * HOUR, outgoing: false },

  // Designers
  { id: 'm-de1', chatId: 'designers', authorId: 'mike', text: 'new icon set in Figma', timestamp: now - DAY, outgoing: false },

  // Weather bot
  { id: 'm-w1', chatId: 'bot-weather', authorId: CURRENT_USER_ID, text: '/weather tomorrow', timestamp: now - 7 * HOUR, outgoing: true, status: 'read' },
  { id: 'm-w2', chatId: 'bot-weather', authorId: 'bot-weather', text: 'Tomorrow: sunny, +22\u00B0C', timestamp: now - 6 * HOUR, outgoing: false },

  // Alex
  { id: 'm-a1', chatId: 'alex', authorId: 'alex', text: 'thanks for the help today', timestamp: now - 2 * DAY - HOUR, outgoing: false },
  { id: 'm-a2', chatId: 'alex', authorId: CURRENT_USER_ID, text: 'see you tomorrow!', timestamp: now - 2 * DAY, outgoing: true, status: 'read' },

  // Crypto
  { id: 'm-c1', chatId: 'crypto', authorId: 'ivan', text: 'BTC just broke 100k again', timestamp: now - 3 * DAY, outgoing: false },
];

export const userNames: Record<string, string> = {
  me: 'You',
  durov: 'Pavel Durov',
  'tg-news': 'Telegram News',
  anna: 'Anna',
  mike: 'Mike',
  mom: 'Mom',
  alex: 'Alex Petrov',
  ivan: 'Ivan',
  'bot-weather': 'Weather Bot',
};
