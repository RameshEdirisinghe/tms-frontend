import React from 'react'

interface MessageItemProps {
  type: 'sent' | 'received';
  text: string;
  time: string;
  delivered?: boolean;
}

const MessageItem: React.FC<MessageItemProps> = ({ type, text, time, delivered }) => {
  return (
    <div className={`flex ${type === 'sent' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[60%] ${type === 'sent' ? 'bg-[var(--color-primary)] text-[var(--color-white)] rounded-tr-[4px]' : 'bg-[var(--color-background3)] text-[var(--color-gray1)] rounded-tl-[4px]'} rounded-[12px] p-3`}>
        <p className='text-[14px]'>{text}</p>
        <div className={`flex items-center ${type === 'sent' ? 'justify-end' : 'justify-start'} gap-1 mt-1`}>
          <p className='text-[10px] text-[var(--color-gray1)]'>{time}</p>
          {type === 'sent' && delivered && (
            <svg className='w-4 h-4 text-[var(--color-gray1)]' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z'/>
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}

export default MessageItem