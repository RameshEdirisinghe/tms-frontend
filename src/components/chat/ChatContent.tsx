import React from 'react'
import MessageItem from './MessageItem'
import ChatInput from './ChatInput'

const ChatContent: React.FC = () => {
  const messages: { type: 'sent' | 'received'; text: string; time: string; delivered?: boolean }[] = [
    { type: 'received', text: "Hey team, how's the project going?", time: '10:15 AM' },
    { type: 'sent', text: 'All good here! Just finished the UI design.', time: '10:16 AM', delivered: true },
    { type: 'received', text: 'Awesome, can you share the latest mockups?', time: '10:18 AM' },
  ]

  return (
    <div className='w-[70%] h-full flex flex-col'>
      <div className='w-full h-[60px] bg-[var(--color-background3)] flex flex-row justify-between items-center px-4 border-b border-[var(--color-stroke)]'>
        <div className='flex flex-row items-center gap-3'>
          <div className='w-10 h-10 bg-[var(--color-gray3)] rounded-full'></div>
          <div className='flex flex-col'>
            <p className='text-[var(--color-white)] text-[16px] font-semibold'>Selected Team</p>
            <p className='text-[var(--color-gray2)] text-[12px]'>Online</p>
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
        {messages.map((message, index) => (
          <MessageItem
            key={index}
            type={message.type}
            text={message.text}
            time={message.time}
            delivered={message.delivered}
          />
        ))}
      </div>
      <ChatInput />
    </div>
  )
}

export default ChatContent