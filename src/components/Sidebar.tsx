import { useMemo, useState } from 'react';
import { Avatar } from './Avatar';
import { formatChatListTime } from '../utils/format';
import { useChats, useDarkMode } from '../store';
import type { Chat } from '../types';
import './Sidebar.css';

interface SidebarProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function Sidebar({ selectedId, onSelect }: SidebarProps) {
  const chats = useChats();
  const { dark, toggle } = useDarkMode();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter(
      (c) =>
        c.title.toLowerCase().includes(q) || c.lastMessagePreview.toLowerCase().includes(q),
    );
  }, [chats, query]);

  return (
    <aside className="tg-sidebar">
      <header className="tg-sidebar-header">
        <button
          className="tg-icon-btn"
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <BurgerIcon />
        </button>
        <div className="tg-search">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {menuOpen && (
          <div className="tg-menu" role="menu" onMouseLeave={() => setMenuOpen(false)}>
            <button onClick={toggle}>{dark ? 'Light mode' : 'Dark mode'}</button>
            <button
              onClick={() => {
                if (confirm('Reset all chats and messages to defaults?')) {
                  localStorage.removeItem('tgclone-state-v1');
                  location.reload();
                }
              }}
            >
              Reset chats
            </button>
            <button onClick={() => alert('This is a frontend-only Telegram clone.')}>
              About
            </button>
          </div>
        )}
      </header>
      <div className="tg-chatlist">
        {filtered.length === 0 && (
          <div className="tg-empty">No chats found</div>
        )}
        {filtered.map((c) => (
          <ChatRow
            key={c.id}
            chat={c}
            active={c.id === selectedId}
            onClick={() => onSelect(c.id)}
          />
        ))}
      </div>
    </aside>
  );
}

function ChatRow({
  chat,
  active,
  onClick,
}: {
  chat: Chat;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`tg-chatrow ${active ? 'is-active' : ''}`}
      onClick={onClick}
    >
      <Avatar
        initials={chat.initials}
        color={chat.avatarColor}
        size={54}
        online={chat.online}
      />
      <div className="tg-chatrow-body">
        <div className="tg-chatrow-line">
          <span className="tg-chatrow-title">
            {chat.title}
            {chat.isVerified && <VerifiedIcon />}
          </span>
          <span className="tg-chatrow-time">
            {formatChatListTime(chat.lastMessageTime)}
          </span>
        </div>
        <div className="tg-chatrow-line">
          <span className="tg-chatrow-preview">{chat.lastMessagePreview}</span>
          <span className="tg-chatrow-meta">
            {chat.muted && <MuteIcon />}
            {chat.pinned && <PinIcon />}
            {chat.unreadCount > 0 && (
              <span className={`tg-unread-badge ${chat.muted ? 'muted' : ''}`}>
                {chat.unreadCount}
              </span>
            )}
          </span>
        </div>
      </div>
    </button>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function BurgerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VerifiedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" style={{ marginLeft: 4 }} fill="#3390ec">
      <path d="M12 0 9.6 2.5l-3.4-.6-.7 3.4-3.3 1.1 1 3.3-2 2.8 2 2.8-1 3.3 3.3 1.1.7 3.4 3.4-.6L12 24l2.4-2.5 3.4.6.7-3.4 3.3-1.1-1-3.3 2-2.8-2-2.8 1-3.3-3.3-1.1-.7-3.4-3.4.6L12 0Z" />
      <path
        d="m7.5 12.3 3 3 6-6"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 4v6l3 4H5l3-4V4h8Zm-5 11h2v6l-1 2-1-2v-6Z" />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 17v-6a7 7 0 0 0-14 0v6L3 19v1h18v-1l-2-2Zm-7 5a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Z" />
    </svg>
  );
}
