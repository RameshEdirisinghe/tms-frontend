import React, { useState } from 'react'
import UserListItem from './UserListItem'

const users = [
  { id: 1, name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=1', online: true },
  { id: 2, name: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?img=2', online: false },
  { id: 3, name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=3', online: true },
  { id: 4, name: 'James Brown', avatar: 'https://i.pravatar.cc/150?img=4', online: false },
  { id: 5, name: 'Lisa Davis', avatar: 'https://i.pravatar.cc/150?img=5', online: true },
  { id: 6, name: 'Robert Taylor', avatar: 'https://i.pravatar.cc/150?img=6', online: false },

  {
        id: 7,
        name: 'Team 1',
       avatar: 'https://i.pinimg.com/1200x/f0/e2/d4/f0e2d4ee62d7dbf7dab72606bb913262.jpg', // Group avatar
        online: false,
        isGroup: true,
        members: [
          { id: 1, name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=1' },
          { id: 2, name: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?img=2' },
          { id: 3, name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=3' },
          { id: 4, name: 'James Brown', avatar: 'https://i.pravatar.cc/150?img=4' },
          { id: 5, name: 'Lisa Davis', avatar: 'https://i.pravatar.cc/150?img=5' },
          { id: 6, name: 'Robert Taylor', avatar: 'https://i.pravatar.cc/150?img=6' },
        ],
      },
];

const chatData: Record<number, { text: string; time: string; hasUnread: boolean; unreadCount: number }[]> = {
  1: [
    { text: 'Can we schedule a review meeting?', time: '10:25 AM', hasUnread: true, unreadCount: 2 },
    { text: 'Thanks! Looking great so far.', time: '10:22 AM', hasUnread: true, unreadCount: 2 },
    { text: 'Awesome, can you share the latest mockups?', time: '10:18 AM', hasUnread: false, unreadCount: 0 },
  ],
  2: [
    { text: 'Maybe add some animations?', time: '9:50 AM', hasUnread: false, unreadCount: 0 },
    { text: 'Looks good, approved!', time: '9:45 AM', hasUnread: false, unreadCount: 0 },
  ],
  3: [
    { text: 'Need feedback on the new design', time: 'Yesterday', hasUnread: true, unreadCount: 1 },
  ],
  4: [
    { text: 'Meeting scheduled for 3 PM', time: 'Yesterday', hasUnread: false, unreadCount: 0 },
  ],
  5: [
    { text: 'Got them, thanks!', time: '2 days ago', hasUnread: true, unreadCount: 3 },
    { text: 'Can you share the docs?', time: '2 days ago', hasUnread: true, unreadCount: 3 },
  ],
  6: [
    { text: 'Great work on the presentation!', time: '2 days ago', hasUnread: false, unreadCount: 0 },
  ],
   7: [
    { text: 'All most done ! everyone', time: '2 days ago', hasUnread: false, unreadCount: 0 },
  ],
};

interface ChatSidebarProps {
  onSelectUser: (user: typeof users[0]) => void;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({ onSelectUser }) => {
  const [selectedUserId, setSelectedUserId] = useState(users[0].id);

  const handleUserClick = (user: typeof users[0]) => {
    setSelectedUserId(user.id);
    onSelectUser(user);
  };

  return (
    <div className='w-[30%] min-w-[250px] h-full bg-[var(--color-background2)] border-r border-[var(--color-stroke)] flex flex-col'>
      <div className='w-full h-[60px] bg-[var(--color-background3)] flex items-center px-4'>
        <div className='relative w-full'>
          <input
            type='text'
            placeholder='Search chats'
            className='w-full bg-[var(--color-background2)] text-[var(--color-gray1)] rounded-[20px] pl-10 pr-4 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-primaryShade)]'
          />
          <svg className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--color-gray1)]' fill='currentColor' viewBox='0 0 24 24'>
            <path d='M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'/>
          </svg>
        </div>
      </div>
      <div className='flex-1 overflow-y-auto'>
        {users.map((user) => {
          const lastMessage = chatData[user.id]?.[0] || { text: 'No messages yet', time: '', hasUnread: false, unreadCount: 0 };
          return (
            <UserListItem
              key={user.id}
              id={user.id}
              name={user.name}
              avatar={user.avatar}
              lastMessage={lastMessage.text}
              time={lastMessage.time}
              hasUnread={lastMessage.hasUnread}
              unreadCount={lastMessage.unreadCount}
              online={user.online}
              isSelected={user.id === selectedUserId}
              onClick={() => handleUserClick(user)}
            />
          );
        })}
      </div>
    </div>
  )
}

export default ChatSidebar