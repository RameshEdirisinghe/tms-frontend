import React, { useState, useEffect } from 'react';
import { getMessagesByChat } from '../../services/chatServices';
import UserListItem from './UserListItem';
import axios from 'axios';

interface User {
  id: number;
  name: string;
  avatar: string;
  profilePic?: string | null;
  online: boolean;
  isGroup?: boolean;
  members?: { id: number; name: string; avatar: string }[];
  chatId: string | null;
}

interface Message {
  _id: string;
  sender: { _id: string; userId?: string; email: string; fullName: string };
  content: string;
  chat: { _id: string };
  readBy: { _id: string; userId?: string; email: string; fullName: string }[];
  sendAt: string;
}

interface ChatSidebarProps {
  onSelectUser: (user: User) => void;
  currentUser: { _id: string; userId: string; email: string; fullName: string };
  users: User[];
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({ onSelectUser, currentUser, users }) => {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [chatData, setChatData] = useState<
    Record<number, { text: string; time: string; hasUnread: boolean; unreadCount: number }>
  >({});
  const [search, setSearch] = useState('');
  console.log(users);
  // Format timestamp to "HH:mm" for today or "MMM d" for other days
  const formatTime = (isoString: string): string => {
    const date = new Date(isoString);
    const today = new Date();
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
    if (isToday) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Fetch messages for all chats to get last message and unread counts
  useEffect(() => {
    const fetchMessages = async () => {
      const newChatData: Record<number, { text: string; time: string; hasUnread: boolean; unreadCount: number }> = {};
      for (const user of users) {
        if (user.chatId) {
          try {
            const messages = await getMessagesByChat(user.chatId);
            const lastMessage = messages[messages.length - 1];
            const unreadCount = messages.filter(
              (msg: Message) => !msg.readBy.some((u) => u._id === currentUser._id)
            ).length;
            newChatData[user.id] = {
              text: lastMessage?.content || 'No messages yet',
              time: lastMessage ? formatTime(lastMessage.sendAt) : '',
              hasUnread: unreadCount > 0,
              unreadCount,
            };
          } catch (err) {
            console.error(`Failed to fetch messages for chat ${user.chatId}:`, err);
            newChatData[user.id] = {
              text: 'No messages yet',
              time: '',
              hasUnread: false,
              unreadCount: 0,
            };
          }
        } else {
          newChatData[user.id] = {
            text: 'No messages yet',
            time: '',
            hasUnread: false,
            unreadCount: 0,
          };
        }
      }
      setChatData(newChatData);
      if (users.length > 0 && !selectedUserId) {
        const mostRecentUser = users.reduce((prev, curr) => {
          const prevTime = newChatData[prev.id]?.time
            ? new Date(newChatData[prev.id].time).getTime()
            : 0;
          const currTime = newChatData[curr.id]?.time
            ? new Date(newChatData[curr.id].time).getTime()
            : 0;
          return currTime > prevTime ? curr : prev;
        }, users[0]);
        setSelectedUserId(mostRecentUser.id);
        onSelectUser(mostRecentUser);
      }
    };

    fetchMessages();
    const intervalId = setInterval(fetchMessages, 10 * 1000); // Refresh every 10 seconds
    return () => clearInterval(intervalId);
  }, [users, currentUser._id, onSelectUser]);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='w-[30%] min-w-[250px] h-full bg-[var(--color-background2)] border-r border-[var(--color-stroke)] flex flex-col'>
      <div className='w-full h-[60px] bg-[var(--color-background3)] flex items-center px-4'>
        <div className='relative w-full'>
          <input
            type='text'
            placeholder='Search chats'
            className='w-full bg-[var(--color-background2)] text-[var(--color-gray1)] rounded-[20px] pl-10 pr-4 py-2 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-primaryShade)]'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <svg
            className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--color-gray1)]'
            fill='currentColor'
            viewBox='0 0 24 24'
          >
            <path d='M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z' />
          </svg>
        </div>
      </div>
      <div className='flex-1 overflow-y-auto'>
        {filteredUsers.length === 0 ? (
          <div className='flex-1 flex items-center justify-center text-gray2'>
            No chats found
          </div>
        ) : (
          filteredUsers.map((user) => {
            const lastMessage = chatData[user.id] || {
              text: 'No messages yet',
              time: '',
              hasUnread: false,
              unreadCount: 0,
            };
            return (
              <UserListItem
                key={user.id}
                id={user.id}
                name={user.name}
                avatar={user.profilePic || user.avatar}
                lastMessage={lastMessage.text}
                time={lastMessage.time}
                hasUnread={lastMessage.hasUnread}
                unreadCount={lastMessage.unreadCount}
                online={user.online}
                isSelected={user.id === selectedUserId}
                onClick={() => {
                  setSelectedUserId(user.id);
                  onSelectUser(user);
                }}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;