import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';

// Sample members for quick access
const quickAccessMembers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'SJ',
    role: 'admin' as const,
    joinedDate: 'Jan 2024',
    posts: 245,
    reputation: 2450,
    isOnline: true,
    bio: 'Senior Frontend Engineer @ Tech Corp'
  },
  {
    id: 2,
    name: 'Mike Chen',
    avatar: 'MC',
    role: 'moderator' as const,
    joinedDate: 'Jan 2024',
    posts: 189,
    reputation: 1890,
    isOnline: true,
    bio: 'React enthusiast & OSS contributor'
  },
  {
    id: 3,
    name: 'Emily Davis',
    avatar: 'ED',
    role: 'member' as const,
    joinedDate: 'Feb 2024',
    posts: 156,
    reputation: 1560,
    isOnline: false,
    bio: 'Full-stack developer learning React'
  }
];

export function FloatingChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { openPrivateChat } = useChat();

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all z-40 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Quick Chat Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 w-80 bg-card border border-border rounded-2xl shadow-2xl z-40 overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white">
              <h3 className="font-bold text-lg">Quick Messages</h3>
              <p className="text-sm text-white/80">Start a conversation</p>
            </div>

            {/* Members List */}
            <div className="p-4 space-y-2 max-h-[400px] overflow-y-auto">
              {quickAccessMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => {
                    openPrivateChat(member);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all group"
                >
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                      {member.avatar}
                    </div>
                    {member.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-card rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold group-hover:text-purple-600 transition-colors">
                      {member.name}
                    </div>
                    <div className="text-sm text-muted-foreground line-clamp-1">
                      {member.bio}
                    </div>
                  </div>
                  <MessageCircle className="w-5 h-5 text-muted-foreground group-hover:text-purple-600 transition-colors" />
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-border bg-muted/30">
              <p className="text-xs text-muted-foreground text-center">
                Go to Groups to see all members
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
