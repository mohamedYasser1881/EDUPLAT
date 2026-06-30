import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Smile, Image as ImageIcon, Crown, Star } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';

export function PrivateChatWindow() {
  const { isPrivateChatOpen, selectedMember, closePrivateChat, getPrivateChatMessages } = useChat();
  const [messageContent, setMessageContent] = useState('');

  if (!selectedMember) return null;

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return (
          <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded text-xs font-bold flex items-center gap-1">
            <Crown className="w-3 h-3" />
            Admin
          </span>
        );
      case 'moderator':
        return (
          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded text-xs font-bold flex items-center gap-1">
            <Star className="w-3 h-3" />
            Mod
          </span>
        );
      default:
        return null;
    }
  };

  const handleSendMessage = () => {
    if (messageContent.trim()) {
      console.log('Sending private message to:', selectedMember.name, messageContent);
      setMessageContent('');
    }
  };

  return (
    <AnimatePresence>
      {isPrivateChatOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closePrivateChat}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card border border-border rounded-2xl w-full max-w-4xl h-[700px] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {selectedMember.avatar}
                  </div>
                  {selectedMember.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-card rounded-full animate-pulse"></div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold">{selectedMember.name}</h3>
                    {getRoleBadge(selectedMember.role)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {selectedMember.isOnline ? (
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Active now
                      </span>
                    ) : (
                      'Offline'
                    )}
                  </p>
                </div>
              </div>
              <button
                onClick={closePrivateChat}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-purple-50/30 to-amber-50/30 dark:from-purple-950/10 dark:to-amber-950/10">
              {getPrivateChatMessages(selectedMember.name).map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-3 ${
                    msg.sender.name === 'You' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-md">
                    {msg.sender.avatar}
                  </div>
                  <div
                    className={`flex-1 max-w-md ${
                      msg.sender.name === 'You' ? 'flex flex-col items-end' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm">{msg.sender.name}</span>
                      <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                    </div>
                    <p
                      className={`text-sm px-4 py-2.5 rounded-xl shadow-sm ${
                        msg.sender.name === 'You'
                          ? 'bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-tr-none'
                          : 'bg-card border border-border rounded-tl-none'
                      }`}
                    >
                      {msg.message}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-border bg-card rounded-b-2xl">
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <textarea
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder={`Message ${selectedMember.name}...`}
                    rows={2}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-3 hover:bg-muted rounded-lg transition-all">
                    <Smile className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button className="p-3 hover:bg-muted rounded-lg transition-all">
                    <ImageIcon className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button
                    onClick={handleSendMessage}
                    className="p-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!messageContent.trim()}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Enter</kbd> to send,{' '}
                <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Shift+Enter</kbd> for new line
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
