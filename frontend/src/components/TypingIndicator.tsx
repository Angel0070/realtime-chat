interface TypingIndicatorProps {
  users: string[];
}

export function TypingIndicator({ users }: TypingIndicatorProps) {
  if (users.length === 0) return null;
  
  const text = users.length === 1 
    ? `${users[0]} печатает...`
    : `${users.length} человек печатают...`;
  
  return (
    <div className="px-4 py-2 text-sm text-gray-400 italic">
      {text}
    </div>
  );
}