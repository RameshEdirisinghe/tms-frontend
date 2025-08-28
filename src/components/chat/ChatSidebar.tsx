import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { getMessagesByChat } from '../../services/chatServices';
import UserListItem from './UserListItem';
import axios from 'axios';

interface User {
  id: number | string;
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

const ChatSidebar: React.FC<ChatSidebarProps> = React.memo(({ 
  onSelectUser, 
  currentUser, 
  users,
}) => {
  const [selectedUserId, setSelectedUserId] = useState<number | string | null>(null);
  const [chatData, setChatData] = useState<
    Record<string, { text: string; time: string; hasUnread: boolean; unreadCount: number }>
  >({});
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(handler);
  }, [search]);

  const formatTime = useCallback((isoString: string): string => {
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
  }, []);

  const calculateUnreadCount = useCallback((messages: Message[], currentUserId: string): number => {
    return messages.filter(
      (msg: Message) => !msg.readBy.some((u) => u._id === currentUserId)
    ).length;
  }, []);

  useEffect(() => {
    const fetchMessages = async () => {
      const newChatData: Record<string, { text: string; time: string; hasUnread: boolean; unreadCount: number }> = {};
      
      const messagePromises = users
        .filter(user => user.chatId)
        .map(async (user) => {
          const userKey = typeof user.id === 'number' ? user.id.toString() : user.id;
          try {
            const messages = await getMessagesByChat(user.chatId!);
            const lastMessage = messages[messages.length - 1];
            const unreadCount = calculateUnreadCount(messages, currentUser._id);
            
            return {
              userKey,
              data: {
                text: lastMessage?.content || 'No messages yet',
                time: lastMessage ? formatTime(lastMessage.sendAt) : '',
                hasUnread: unreadCount > 0,
                unreadCount,
              }
            };
          } catch (err) {
            console.error(`Failed to fetch messages for chat ${user.chatId}:`, err);
            return {
              userKey,
              data: {
                text: 'No messages yet',
                time: '',
                hasUnread: false,
                unreadCount: 0,
              }
            };
          }
        });

      const messageResults = await Promise.all(messagePromises);
      messageResults.forEach(({ userKey, data }) => {
        newChatData[userKey] = data;
      });

      // Set default chat data for users without chats
      users.forEach(user => {
        const userKey = typeof user.id === 'number' ? user.id.toString() : user.id;
        if (!newChatData[userKey]) {
          newChatData[userKey] = {
            text: 'No messages yet',
            time: '',
            hasUnread: false,
            unreadCount: 0,
          };
        }
      });

      setChatData(newChatData);

      if (users.length > 0 && !selectedUserId) {
        const mostRecentUser = users.reduce((prev, curr) => {
          const prevKey = typeof prev.id === 'number' ? prev.id.toString() : prev.id;
          const currKey = typeof curr.id === 'number' ? curr.id.toString() : curr.id;
          
          const prevTime = newChatData[prevKey]?.time
            ? new Date(newChatData[prevKey].time).getTime()
            : 0;
          const currTime = newChatData[currKey]?.time
            ? new Date(newChatData[currKey].time).getTime()
            : 0;
            
          return currTime > prevTime ? curr : prev;
        }, users[0]);
        
        setSelectedUserId(mostRecentUser.id);
        onSelectUser(mostRecentUser);
      }
    };

    fetchMessages();
  }, [users, currentUser._id, onSelectUser, calculateUnreadCount, formatTime]);

  const filteredUsers = useMemo(() => 
    users.filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    ), [users, debouncedSearch]);

  const handleSelectUser = useCallback((user: User) => {
    setSelectedUserId(user.id);
    onSelectUser(user);
  }, [onSelectUser]);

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
            const userKey = typeof user.id === 'number' ? user.id.toString() : user.id;
            const lastMessage = chatData[userKey] || {
              text: 'No messages yet',
              time: '',
              hasUnread: false,
              unreadCount: 0,
            };
            
            return (
              <UserListItem
                key={userKey}
                id={user.id}
                name={user.name}
                avatar={user.profilePic || user.avatar}
                lastMessage={lastMessage.text}
                time={lastMessage.time}
                hasUnread={lastMessage.hasUnread}
                unreadCount={lastMessage.unreadCount}
                online={user.online}
                isSelected={user.id === selectedUserId}
                onClick={() => handleSelectUser(user)}
              />
            );
          })
        )}
      </div>
    </div>
  );
});

export default ChatSidebar;