import './Avatar.css';

interface AvatarProps {
  initials: string;
  color: string;
  size?: number;
  online?: boolean;
}

export function Avatar({ initials, color, size = 54, online }: AvatarProps) {
  return (
    <div className="tg-avatar-wrap" style={{ width: size, height: size }}>
      <div
        className="tg-avatar"
        style={{ background: color, fontSize: Math.round(size * 0.4) }}
      >
        {initials}
      </div>
      {online && <span className="tg-avatar-online" />}
    </div>
  );
}
