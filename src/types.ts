export interface Message {
  id: string;
  chatId: string;
  authorId: string;
  text: string;
  timestamp: number;
  outgoing: boolean;
  status?: 'sending' | 'sent' | 'read';
}

export interface Chat {
  id: string;
  title: string;
  avatarColor: string;
  initials: string;
  lastMessagePreview: string;
  lastMessageTime: number;
  unreadCount: number;
  online?: boolean;
  pinned?: boolean;
  muted?: boolean;
  type: 'private' | 'group' | 'channel' | 'bot' | 'saved';
  membersCount?: number;
  isVerified?: boolean;
  status?: string;
}
