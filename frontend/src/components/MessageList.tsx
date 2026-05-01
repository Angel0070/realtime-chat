import { useEffect, useRef } from 'react';

interface Message {
  id: number;
  user: string;
  text: string;
  time: string;
  isSystem?: boolean;
}

interface MessageListProps {
  messages: Message[];
  currentUser: string;
}

export function MessageList({ messages, currentUser }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg) => {
        const isCurrentUser = msg.user === currentUser;
        const isSystem = msg.isSystem;
        
        if (isSystem) {
          return (
            <div key={msg.id} className="text-center text-xs text-gray-400 my-2">
              {msg.text}
            </div>
          );
        }
        
        return (
          <div key={msg.id} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] ${isCurrentUser ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white'} rounded-2xl px-4 py-2 shadow-sm`}>
              {!isCurrentUser && (
                <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  {msg.user}
                </div>
              )}
              <div className="break-words">{msg.text}</div>
              <div className={`text-xs mt-1 ${isCurrentUser ? 'text-blue-200' : 'text-gray-400'}`}>
                {msg.time}
              </div>
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}