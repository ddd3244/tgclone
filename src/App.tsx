import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { useLocalSelected } from './store';
import './App.css';

export default function App() {
  const [selected, setSelected] = useLocalSelected();
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 700);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 700);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showSidebar = !isMobile || !selected;
  const showChat = !isMobile || selected;

  return (
    <div className="tg-app">
      {showSidebar && (
        <Sidebar selectedId={selected} onSelect={setSelected} />
      )}
      {showChat && (
        <ChatView
          chatId={selected}
          onBack={isMobile ? () => setSelected(null) : undefined}
        />
      )}
    </div>
  );
}
