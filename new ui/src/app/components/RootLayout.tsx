import { Outlet, useLocation } from 'react-router';
import { useState } from 'react';
import { TopNavBar } from './TopNavBar';
import { SidePanel } from './SidePanel';
import { Footer } from './Footer';
import { ChatbotButton } from './ChatbotButton';

export function RootLayout() {
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const location = useLocation();
  // Hide chatbot on AI Agent pages — it conflicts with the assessment input
  const showChatbot = !location.pathname.startsWith('/agent');

  return (
    <div className="min-h-screen flex flex-col">
      <TopNavBar onMenuClick={() => setIsSidePanelOpen(true)} />
      <SidePanel isOpen={isSidePanelOpen} onClose={() => setIsSidePanelOpen(false)} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      {showChatbot && <ChatbotButton />}
    </div>
  );
}
