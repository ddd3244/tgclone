import { useEffect, useMemo, useRef, useState } from 'react';
import { Avatar } from './Avatar';
import { dateKey, formatDateSeparator, formatTime } from '../utils/format';
import { ME, markRead, sendMessage, useChat, useMessages } from '../store';
import { userNames } from '../mocks/data';
import './ChatView.css';

interface ChatViewProps {
  chatId: string | null;
  onBack?: () => void;
}

export function ChatView({ chatId, onBack }: ChatViewProps) {
  const chat = useChat(chatId);
  const messages = useMessages(chatId);
  const [text, setText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatId) markRead(chatId);
  }, [chatId]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chatId, messages.length]);

  const grouped = useMemo(() => {
    const groups: { date: string; ts: number; items: typeof messages }[] = [];
    for (const m of messages) {
      const k = dateKey(m.timestamp);
      const last = groups[groups.length - 1];
      if (last && last.date === k) last.items.push(m);
      else groups.push({ date: k, ts: m.timestamp, items: [m] });
    }
    return groups;
  }, [messages]);

  if (!chat) {
    return (
      <section className="tg-chatview tg-chatview-empty">
        <div className="tg-empty-bubble">Select a chat to start messaging</div>
      </section>
    );
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!chatId) return;
    sendMessage(chatId, text);
    setText('');
  }

  return (
    <section className="tg-chatview">
      <header className="tg-chat-header">
        {onBack && (
          <button className="tg-icon-btn tg-back-btn" onClick={onBack} aria-label="Back">
            <BackIcon />
          </button>
        )}
        <Avatar
          initials={chat.initials}
          color={chat.avatarColor}
          size={42}
          online={chat.online}
        />
        <div className="tg-chat-header-info">
          <div className="tg-chat-header-title">{chat.title}</div>
          <div className="tg-chat-header-status">
            {chat.type === 'channel'
              ? `${formatMembers(chat.membersCount)} subscribers`
              : chat.type === 'group'
              ? `${formatMembers(chat.membersCount)} members`
              : chat.type === 'saved'
              ? 'your private notes'
              : chat.online
              ? 'online'
              : chat.status ?? 'last seen recently'}
          </div>
        </div>
        <div className="tg-chat-header-actions">
          <button className="tg-icon-btn" aria-label="Search">
            <SearchIcon />
          </button>
          <button className="tg-icon-btn" aria-label="Call">
            <CallIcon />
          </button>
          <button className="tg-icon-btn" aria-label="More">
            <MoreIcon />
          </button>
        </div>
      </header>

      <div className="tg-chat-bg">
        <div className="tg-chat-scroll" ref={scrollRef}>
          <div className="tg-chat-inner">
            {grouped.map((g) => (
              <div key={g.date} className="tg-chat-group">
                <div className="tg-date-sep">
                  <span>{formatDateSeparator(g.ts)}</span>
                </div>
                {g.items.map((m, i) => {
                  const prev = g.items[i - 1];
                  const next = g.items[i + 1];
                  const sameAuthorPrev = prev && prev.authorId === m.authorId && !prev.outgoing === !m.outgoing;
                  const sameAuthorNext = next && next.authorId === m.authorId && !next.outgoing === !m.outgoing;
                  const showAuthor =
                    !m.outgoing &&
                    (chat.type === 'group' || chat.type === 'channel') &&
                    !sameAuthorPrev;
                  return (
                    <div
                      key={m.id}
                      className={`tg-msg ${m.outgoing ? 'out' : 'in'} ${
                        sameAuthorPrev ? 'group-prev' : ''
                      } ${sameAuthorNext ? 'group-next' : ''}`}
                    >
                      <div className="tg-bubble">
                        {showAuthor && (
                          <div className="tg-bubble-author">
                            {userNames[m.authorId] ?? m.authorId}
                          </div>
                        )}
                        <div className="tg-bubble-text">{m.text}</div>
                        <div className="tg-bubble-meta">
                          <span>{formatTime(m.timestamp)}</span>
                          {m.outgoing && (
                            <CheckIcon read={m.status === 'read'} />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <form className="tg-composer" onSubmit={handleSend}>
        <button type="button" className="tg-icon-btn" aria-label="Attach">
          <AttachIcon />
        </button>
        <textarea
          rows={1}
          placeholder="Message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend(e);
            }
          }}
        />
        <button type="submit" className="tg-send-btn" aria-label="Send" disabled={!text.trim()}>
          {text.trim() ? <SendIcon /> : <MicIcon />}
        </button>
      </form>
    </section>
  );
}

function formatMembers(n?: number) {
  if (!n) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
function CallIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.58 3.57a1 1 0 0 1-.25 1l-2.23 2.23Z" />
    </svg>
  );
}
function MoreIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="6" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="12" cy="18" r="1.6" />
    </svg>
  );
}
function AttachIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="m21 12-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-2.8-2.8L15.5 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function SendIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.5 21 22 12 2.5 3l3 9-3 9Zm3.5-9 11-3-11-3v6Z" />
    </svg>
  );
}
function MicIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.93V21h2v-3.07A7 7 0 0 0 19 11h-2Z" />
    </svg>
  );
}
function CheckIcon({ read }: { read: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ marginLeft: 2 }}>
      <path
        d="m4 12 4 4 8-8"
        stroke={read ? 'var(--tg-accent)' : 'var(--tg-text-secondary)'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {read && (
        <path
          d="m10 12 4 4 8-8"
          stroke="var(--tg-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
