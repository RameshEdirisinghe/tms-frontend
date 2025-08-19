import React, { useState } from 'react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onTyping: () => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, onTyping }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && message.trim()) {
      handleSend();
    }
    onTyping(); // Trigger typing indicator
  };

  return (
    <div className='w-full h-[60px] bg-[var(--color-background3)] flex flex-row items-center px-4 gap-3 border-t border-[var(--color-stroke)]'>
      <button className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'>
        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z'/>
        </svg>
      </button>
      <input
        type='text'
        placeholder='Type a message'
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        className='flex-1 bg-[var(--color-background1)] text-[var(--color-white)] rounded-[20px] p-2 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-primaryShade)]'
      />
      <button
        onClick={handleSend}
        className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'
      >
        <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M2.01 21L23 12 2.01 3 2 10l15 2-15 2z'/>
        </svg>
      </button>
    </div>
  );
};

export default ChatInput;