import React from 'react'

interface UserListItemProps {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  hasUnread: boolean;
  unreadCount: number;
  online: boolean;
  isSelected: boolean;
  onClick: () => void;
}

const UserListItem: React.FC<UserListItemProps> = ({ name, avatar, lastMessage, time, hasUnread, unreadCount, online, isSelected, onClick }) => {
  return (
    <div
      className={`flex flex-row items-center gap-3 p-4 hover:bg-[var(--color-background3)] cursor-pointer border-b border-[var(--color-stroke)] ${isSelected ? 'bg-[var(--color-background3)]' : ''}`}
      onClick={onClick}
    >
      <div className='relative'>
        <img src={avatar} className='w-10 h-10 rounded-full' alt={`${name}'s avatar`} />
        {online && (
          <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--color-background2)] animate-pulse'></div>
        )}
      </div>
      <div className='flex flex-col flex-1 min-w-0'>
        <p className='text-[var(--color-white)] text-[15px] font-medium'>{name}</p>
        <p className='text-[var(--color-gray2)] text-[13px] truncate'>{lastMessage}</p>
      </div>
      <div className='ml-auto flex flex-col items-end'>
        <p className='text-[var(--color-gray2)] text-[12px]'>{time}</p>
        {hasUnread && (
          <div className='w-5 h-5 bg-[var(--color-primary)] text-[var(--color-white)] text-[10px] rounded-full flex items-center justify-center mt-1'>
            {unreadCount}
          </div>
        )}
      </div>
    </div>
  )
}

export default UserListItem