import { RouterProvider } from 'react-router';
import { ThemeProvider } from 'next-themes';
import { router } from './routes';
import { ChatProvider } from './contexts/ChatContext';
import { PrivateChatWindow } from './components/PrivateChatWindow';
import { FloatingChatButton } from './components/FloatingChatButton';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ChatProvider>
        <RouterProvider router={router} />
        <PrivateChatWindow />
        <FloatingChatButton />
      </ChatProvider>
    </ThemeProvider>
  );
}

export default App;