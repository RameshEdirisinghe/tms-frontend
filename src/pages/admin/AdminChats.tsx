import React, { useState, useEffect } from 'react';
import ChatHeader from '../../components/chat/ChatHeader';
import ChatSidebar from '../../components/chat/ChatSidebar';
import ChatContent from '../../components/chat/ChatContent';

interface User {
  id: number;
  name: string;
  avatar: string;
  online: boolean;
  isGroup?: boolean;
  members?: { id: number; name: string; avatar: string }[];
}

const AdminChats: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    const users: User[] = [
      { id: 1, name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=1', online: true },
      { id: 2, name: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?img=2', online: false },
      { id: 3, name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=3', online: true },
      { id: 4, name: 'James Brown', avatar: 'https://i.pravatar.cc/150?img=4', online: false },
      { id: 5, name: 'Lisa Davis', avatar: 'https://i.pravatar.cc/150?img=5', online: true },
      { id: 6, name: 'Robert Taylor', avatar: 'https://i.pravatar.cc/150?img=6', online: false },
      {
        id: 7,
        name: 'Team 1',
        avatar: 'https://i.pravatar.cc/150?img=7', // Group avatar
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

    const lastMessageTimes: { [key: string]: string } = {
      '1': '2025-08-19T10:25:00',
      '2': '2025-08-19T09:50:00',
      '3': '2025-08-18T12:00:00',
      '4': '2025-08-18T15:00:00',
      '5': '2025-08-17T14:00:00',
      '6': '2025-08-17T10:00:00',
      '7': '2025-08-19T10:25:00',
    };

    const mostRecentUserId = Object.keys(lastMessageTimes).reduce((a, b) =>
      new Date(lastMessageTimes[a]) > new Date(lastMessageTimes[b]) ? a : b
    );
    const defaultUser = users.find((user) => user.id === parseInt(mostRecentUserId)) || users[0];
    setSelectedUser(defaultUser);
  }, []);

  return (
    <div className="w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6">
      <ChatHeader />
      <div className="w-full h-full mt-3.5 bg-[var(--color-background2)] rounded-[16px] border border-[var(--color-stroke)] flex flex-row text-[var(--color-white)] overflow-hidden">
        <ChatSidebar onSelectUser={setSelectedUser} />
        <ChatContent selectedUser={selectedUser} />
      </div>
    </div>
  );
};

export default AdminChats;