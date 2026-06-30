import { createContext, useContext, useState, ReactNode } from 'react';

interface Member {
  id: number;
  name: string;
  avatar: string;
  role: 'admin' | 'moderator' | 'member';
  joinedDate: string;
  posts: number;
  reputation: number;
  isOnline?: boolean;
  bio?: string;
}

interface ChatMessage {
  id: number;
  sender: {
    name: string;
    avatar: string;
  };
  message: string;
  timestamp: string;
  isRead?: boolean;
}

interface ChatContextType {
  isPrivateChatOpen: boolean;
  selectedMember: Member | null;
  openPrivateChat: (member: Member) => void;
  closePrivateChat: () => void;
  getPrivateChatMessages: (memberName: string) => ChatMessage[];
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isPrivateChatOpen, setIsPrivateChatOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const openPrivateChat = (member: Member) => {
    setSelectedMember(member);
    setIsPrivateChatOpen(true);
  };

  const closePrivateChat = () => {
    setIsPrivateChatOpen(false);
    // Don't clear selectedMember immediately to allow exit animation
    setTimeout(() => setSelectedMember(null), 300);
  };

  // Private Chat Messages (Unified across the app)
  const getPrivateChatMessages = (memberName: string): ChatMessage[] => {
    const privateChats: Record<string, ChatMessage[]> = {
      'Sarah Johnson': [
        {
          id: 1,
          sender: { name: 'Sarah Johnson', avatar: 'SJ' },
          message: 'Hey! Thanks for reaching out. How can I help you?',
          timestamp: '9:30 AM',
        },
        {
          id: 2,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Hi Sarah! I was wondering if you could review my React component architecture.',
          timestamp: '9:32 AM',
        },
        {
          id: 3,
          sender: { name: 'Sarah Johnson', avatar: 'SJ' },
          message: 'Of course! Send me the GitHub link and I\'ll take a look this afternoon.',
          timestamp: '9:35 AM',
        },
        {
          id: 4,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Awesome, thank you so much! Here\'s the link: github.com/myproject',
          timestamp: '9:36 AM',
        },
        {
          id: 5,
          sender: { name: 'Sarah Johnson', avatar: 'SJ' },
          message: 'Got it! I\'ll review it and get back to you with feedback by EOD. 👍',
          timestamp: '9:40 AM',
        },
      ],
      'Mike Chen': [
        {
          id: 1,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Hey Mike! Loved your tip about React.memo() in the group.',
          timestamp: 'Yesterday',
        },
        {
          id: 2,
          sender: { name: 'Mike Chen', avatar: 'MC' },
          message: 'Thanks! Performance optimization is my passion. Do you have a specific use case?',
          timestamp: 'Yesterday',
        },
        {
          id: 3,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Yeah, I have a component that re-renders too often. Not sure if memo is the right solution.',
          timestamp: 'Yesterday',
        },
        {
          id: 4,
          sender: { name: 'Mike Chen', avatar: 'MC' },
          message: 'Let\'s hop on a quick call tomorrow and debug it together!',
          timestamp: 'Yesterday',
        },
      ],
      'Emily Davis': [
        {
          id: 1,
          sender: { name: 'Emily Davis', avatar: 'ED' },
          message: 'Hi! I saw your question in the chat. Want to collaborate on that form hook?',
          timestamp: '2:00 PM',
        },
        {
          id: 2,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Absolutely! I\'ve been working on something similar. We should combine our efforts!',
          timestamp: '2:05 PM',
        },
        {
          id: 3,
          sender: { name: 'Emily Davis', avatar: 'ED' },
          message: 'Perfect! Let\'s set up a repo and start building. I\'ll create it tonight.',
          timestamp: '2:10 PM',
        },
      ],
      'David Lee': [
        {
          id: 1,
          sender: { name: 'David Lee', avatar: 'DL' },
          message: 'Hey! Checked out your TypeScript setup. Really clean!',
          timestamp: '3:30 PM',
        },
        {
          id: 2,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Thanks! Took me a while to get it right. Happy to share the config.',
          timestamp: '3:35 PM',
        },
      ],
      'Lisa Anderson': [
        {
          id: 1,
          sender: { name: 'You', avatar: 'YU' },
          message: 'Hi Lisa! Your UI designs are amazing. Do you use Figma?',
          timestamp: '4:00 PM',
        },
        {
          id: 2,
          sender: { name: 'Lisa Anderson', avatar: 'LA' },
          message: 'Thank you! Yes, Figma is my go-to tool. I can share some design systems if you\'re interested!',
          timestamp: '4:15 PM',
        },
        {
          id: 3,
          sender: { name: 'You', avatar: 'YU' },
          message: 'That would be incredible! I\'m trying to improve my design skills.',
          timestamp: '4:20 PM',
        },
      ],
      'Alex Thompson': [
        {
          id: 1,
          sender: { name: 'Alex Thompson', avatar: 'AT' },
          message: 'Yo! Saw you\'re interested in React Native. I can help you get started!',
          timestamp: '5:00 PM',
        },
        {
          id: 2,
          sender: { name: 'You', avatar: 'YU' },
          message: 'That would be great! I want to build a mobile app but not sure where to start.',
          timestamp: '5:05 PM',
        },
        {
          id: 3,
          sender: { name: 'Alex Thompson', avatar: 'AT' },
          message: 'No problem! Let\'s start with the basics. I\'ll send you some resources.',
          timestamp: '5:10 PM',
        },
      ],
    };
    return privateChats[memberName] || [];
  };

  return (
    <ChatContext.Provider
      value={{
        isPrivateChatOpen,
        selectedMember,
        openPrivateChat,
        closePrivateChat,
        getPrivateChatMessages,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
