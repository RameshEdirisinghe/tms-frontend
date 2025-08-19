import React from 'react'
import MessageItem from './MessageItem'
import ChatInput from './ChatInput'

interface User {
  id: number;
  name: string;
  avatar: string;
  online: boolean;
}

interface Message {
  id: number;
  type: 'sent' | 'received';
  text: string;
  time: string;
  sender?: string;
  delivered?: boolean;
}

const chatData: Record<number, Message[]> = {
  1: [
    { id: 1, type: 'received', text: "Hey team, how's the project going?", time: '10:15 AM', sender: 'Sarah Johnson' },
    { id: 2, type: 'sent', text: 'All good here! Just finished the UI design.', time: '10:16 AM', delivered: true },
    { id: 3, type: 'received', text: 'Awesome, can you share the latest mockups?', time: '10:18 AM', sender: 'Sarah Johnson' },
    { id: 4, type: 'sent', text: 'Sure, just uploaded them to the shared drive.', time: '10:20 AM', delivered: true },
    { id: 5, type: 'received', text: 'Thanks! Looking great so far.', time: '10:22 AM', sender: 'Sarah Johnson' },
    { id: 6, type: 'received', text: 'Can we schedule a review meeting?', time: '10:25 AM', sender: 'Sarah Johnson' },
  ],
  2: [
    { id: 1, type: 'received', text: 'Looks good, approved!', time: '9:45 AM', sender: 'Michael Chen' },
    { id: 2, type: 'sent', text: 'Thanks! Any feedback on the implementation?', time: '9:47 AM', delivered: true },
    { id: 3, type: 'received', text: 'Maybe add some animations?', time: '9:50 AM', sender: 'Michael Chen' },
  ],
  3: [
    { id: 1, type: 'received', text: 'Need feedback on the new design', time: 'Yesterday', sender: 'Emma Wilson' },
    { id: 2, type: 'sent', text: 'Looks great! Maybe adjust the color scheme?', time: 'Yesterday', delivered: true },
  ],
  4: [
    { id: 1, type: 'received', text: 'Meeting scheduled for 3 PM', time: 'Yesterday', sender: 'James Brown' },
    { id: 2, type: 'sent', text: 'Perfect, I’ll be there.', time: 'Yesterday', delivered: true },
  ],
  5: [
    { id: 1, type: 'received', text: 'Can you share the docs?', time: '2 days ago', sender: 'Lisa Davis' },
    { id: 2, type: 'sent', text: 'Sure, I’ll send them over now.', time: '2 days ago', delivered: true },
    { id: 3, type: 'received', text: 'Got them, thanks!', time: '2 days ago', sender: 'Lisa Davis' },
  ],
  6: [
    { id: 1, type: 'received', text: 'Great work on the presentation!', time: '2 days ago', sender: 'Robert Taylor' },
    { id: 2, type: 'sent', text: 'Thanks! Appreciate the feedback.', time: '2 days ago', delivered: true },
  ],
};

interface ChatContentProps {
  selectedUser: User | null;
}

const ChatContent: React.FC<ChatContentProps> = ({ selectedUser }) => {
  if (!selectedUser) {
    return (
      <div className='w-[70%] h-full flex flex-col items-center justify-center bg-[var(--color-background2)]'>
        <p className='text-[var(--color-gray2)] text-[16px]'>Select a user to start chatting</p>
      </div>
    );
  }

  const messages = chatData[selectedUser.id] || [];

  return (
    <div className='w-[70%] h-full flex flex-col'>
      <div className='w-full h-[60px] bg-[var(--color-background3)] flex flex-row justify-between items-center px-4 border-b border-[var(--color-stroke)]'>
        <div className='flex flex-row items-center gap-3'>
          <div className='relative'>
            <img src={selectedUser.avatar} className='w-10 h-10 rounded-full' alt={`${selectedUser.name}'s avatar`} />
            {selectedUser.online && (
              <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--color-background3)] animate-pulse'></div>
            )}
          </div>
          <div className='flex flex-col'>
            <p className='text-[var(--color-white)] text-[16px] font-semibold'>{selectedUser.name}</p>
            <p className='text-[var(--color-gray2)] text-[12px]'>{selectedUser.online ? 'Online' : 'Offline'}</p>
          </div>
        </div>
        <div className='flex flex-row gap-3'>
          <button className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'>
            <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'/>
            </svg>
          </button>
          <button className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'>
            <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z'/>
            </svg>
          </button>
        </div>
      </div>
      <div className='flex-1 overflow-y-auto p-4 space-y-4 bg-[var(--color-background2)]'>
        {messages.map((message) => (
          <MessageItem
            key={message.id}
            type={message.type}
            text={message.text}
            time={message.time}
            delivered={message.delivered}
            sender={message.sender}
          />
        ))}
      </div>
      <ChatInput />
    </div>
  )
}

export default ChatContent