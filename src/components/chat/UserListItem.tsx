import React from 'react'

interface UserListItemProps {
  index: number;
  name: string;
  time: string;
  hasUnread: boolean;
  unreadCount: number;
}

const UserListItem: React.FC<UserListItemProps> = ({ name, time, hasUnread, unreadCount }) => {
  return (
    <div className='flex flex-row items-center gap-3 p-4 hover:bg-[var(--color-background3)] cursor-pointer border-b border-[var(--color-stroke)]'>
      <div className='w-10 h-10 bg-[var(--color-gray3)] rounded-full'></div>
      <div className='flex flex-col'>
        <p className='text-[var(--color-white)] text-[15px] font-medium'>{name}</p>
        <p className='text-[var(--color-gray2)] text-[13px] truncate'>Last message preview...</p>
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