import { useEffect, useState, useCallback, useMemo, useSyncExternalStore } from 'react';
import type { Chat, Message } from './types';
import { initialChats, initialMessages, CURRENT_USER_ID } from './mocks/data';

const STORAGE_KEY = 'tgclone-state-v1';

interface State {
  chats: Chat[];
  messages: Message[];
}

function loadState(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as State;
      if (parsed?.chats?.length && parsed?.messages) return parsed;
    }
  } catch {
    /* ignore */
  }
  return { chats: initialChats, messages: initialMessages };
}

function saveState(state: State) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

const listeners = new Set<() => void>();
let state: State = loadState();

function setState(next: State) {
  state = next;
  saveState(state);
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

function getSnapshot() {
  return state;
}

export function useAppState() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useChats() {
  const s = useAppState();
  return useMemo(() => {
    return [...s.chats].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return b.lastMessageTime - a.lastMessageTime;
    });
  }, [s.chats]);
}

export function useMessages(chatId: string | null) {
  const s = useAppState();
  return useMemo(() => {
    if (!chatId) return [];
    return s.messages
      .filter((m) => m.chatId === chatId)
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [s.messages, chatId]);
}

export function useChat(chatId: string | null) {
  const s = useAppState();
  return useMemo(() => s.chats.find((c) => c.id === chatId) ?? null, [s.chats, chatId]);
}

export function sendMessage(chatId: string, text: string) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const id = `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const ts = Date.now();
  const newMsg: Message = {
    id,
    chatId,
    authorId: CURRENT_USER_ID,
    text: trimmed,
    timestamp: ts,
    outgoing: true,
    status: 'sent',
  };
  const chats = state.chats.map((c) =>
    c.id === chatId
      ? { ...c, lastMessagePreview: `You: ${trimmed}`, lastMessageTime: ts }
      : c,
  );
  setState({ chats, messages: [...state.messages, newMsg] });

  // Simulate auto-reply for non-saved chats / non-channels
  const chat = state.chats.find((c) => c.id === chatId);
  if (chat && chat.type !== 'saved' && chat.type !== 'channel') {
    setTimeout(() => {
      simulateReply(chatId);
    }, 900 + Math.random() * 1200);
  }
}

const replyPool = [
  'Got it \uD83D\uDC4D',
  'Interesting!',
  'Haha, true.',
  'I\u2019ll check and get back to you.',
  'Sounds good.',
  'Sure, why not.',
  'Let me think about it.',
  'Thanks for letting me know!',
  '\uD83D\uDD25\uD83D\uDD25',
  'Could you elaborate?',
];

function simulateReply(chatId: string) {
  const chat = state.chats.find((c) => c.id === chatId);
  if (!chat) return;
  const text = replyPool[Math.floor(Math.random() * replyPool.length)];
  const ts = Date.now();
  const authorId =
    chat.type === 'group' ? ['anna', 'mike', 'ivan'][Math.floor(Math.random() * 3)] : chat.id;
  const newMsg: Message = {
    id: `m-${ts}-${Math.random().toString(36).slice(2, 6)}`,
    chatId,
    authorId,
    text,
    timestamp: ts,
    outgoing: false,
  };
  const chats = state.chats.map((c) =>
    c.id === chatId
      ? { ...c, lastMessagePreview: text, lastMessageTime: ts }
      : c,
  );
  setState({ chats, messages: [...state.messages, newMsg] });
}

export function markRead(chatId: string) {
  const chats = state.chats.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c));
  setState({ chats, messages: state.messages });
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  setState({ chats: initialChats, messages: initialMessages });
}

export function useLocalSelected(): [string | null, (id: string | null) => void] {
  const [selected, setSelected] = useState<string | null>(() => {
    return localStorage.getItem('tgclone-selected') || 'durov';
  });
  useEffect(() => {
    if (selected) localStorage.setItem('tgclone-selected', selected);
    else localStorage.removeItem('tgclone-selected');
  }, [selected]);
  return [selected, setSelected];
}

export const ME = CURRENT_USER_ID;

export function useDarkMode() {
  const [dark, setDark] = useState(() => localStorage.getItem('tgclone-theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('tgclone-theme', dark ? 'dark' : 'light');
  }, [dark]);
  const toggle = useCallback(() => setDark((d) => !d), []);
  return { dark, toggle };
}
