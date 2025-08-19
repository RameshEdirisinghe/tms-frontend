import React from 'react'
import UserListItem from './UserListItem'

const ChatSidebar: React.FC = () => {
  return (
    <div className='w-[30%] min-w-[250px] h-full bg-[var(--color-background2)] border-r border-[var(--color-stroke)] flex flex-col'>
      <div className='w-full h-[60px] bg-[var(--color-background3)] flex items-center px-4'>
        <div className='relative w-full'>
          <input
            type='text'
            placeholder='Search chats'
            className='w-full bg-[var(--color-background2)] text-[var(--color-gray1)] rounded-[20px] pl-10 pr-4 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-primaryShade)]'
          />
          <svg className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--color-gray2)]' fill='currentColor' viewBox='0 0 24 24'>
            <path d='M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'/>
          </svg>
        </div>
      </div>
      <div className='flex-1 overflow-y-auto'>
        {[...Array(5)].map((_, index) => (
          <UserListItem
            key={index}
            index={index}
            name={`Team Member ${index + 1}`}
            time={`10:${15 + index} AM`}
            hasUnread={index % 2 === 0}
            unreadCount={index + 1}
          />
        ))}
      </div>
    </div>
  )
}

export default ChatSidebar