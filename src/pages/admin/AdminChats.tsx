import React, { useState, useEffect } from 'react';
import { getAdminChat, getTeamChat, getMessagesByChat} from '../../services/chatServices';
import { getTeams as getAllTeams } from '../../services/teamService';
import { getCurrentUser,getAllUsers } from '../../services/userService';
import ChatHeader from '../../components/chat/ChatHeader';
import ChatSidebar from '../../components/chat/ChatSidebar';
import ChatContent from '../../components/chat/ChatContent';
import { Spinner } from '@heroui/react';
import axios from 'axios';

interface User {
  id: String | number;
  name: string;
  avatar: string;
  online: boolean;
  isGroup?: boolean;
  members?: { id: number; name: string; avatar: string }[];
  chatId: string | null;
}

interface BackendUser {
  _id: string;
  userId?: string;
  email: string;
  fullName: string;
  userRole?: string;
}

interface Team {
  _id: string;
  name: string;
  members: BackendUser[];
}

interface Chat {
  _id: string;
  chatType: string;
  users: BackendUser[];
  teamId?: { _id: string; name: string };
  isDeleted?: boolean;
}

interface Message {
  _id: string;
  sender: BackendUser;
  content: string;
  chat: { _id: string };
  readBy: BackendUser[];
  sendAt: string;
}

const AdminChats: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [currentUser, setCurrentUser] = useState<BackendUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const currentUserId = localStorage.getItem('userId');

    const fetchCurrentUserAndChats = async () => {
      if (!currentUserId) {
        setError('User not authenticated. Please log in.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Fetch current user
        const user = await getCurrentUser();
        setCurrentUser(user);

        // Fetch all users
        const allUsers = await getAllUsers();
        const filteredUsers = allUsers.filter((user) => user._id !== currentUserId); 

        const adminChats: { chat: Chat | null; user: BackendUser }[] = [];
        for (const user of filteredUsers) {
          try {
            const chat = await getAdminChat(user._id);
            if (!chat.isDeleted) adminChats.push({ chat, user });
          } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
              adminChats.push({ chat: null, user });
            } else {
              console.error(`Failed to fetch admin chat for user ${user._id}:`, err);
            }
          }
        }

        // Fetch all teams
        const allTeams = await getAllTeams();

        const teamChats: { chat: Chat | null; team: Team }[] = [];
        for (const team of allTeams) {
          try {
            const chat = await getTeamChat(team._id);
            if (!chat.isDeleted) teamChats.push({ chat, team });
          } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
              teamChats.push({ chat: null, team });
            } else {
              console.error(`Failed to fetch team chat for team ${team._id}:`, err);
            }
          }
        }

        // Fetch latest message timestamps for all chats
        const chatTimestamps: { [chatId: string]: string } = {};
        const allChats = [...adminChats, ...teamChats];
        for (const item of allChats) {
          const chatId = item.chat?._id || null;
          if (chatId) {
            try {
              const messages = await getMessagesByChat(chatId);
              const latestMessage = messages[messages.length - 1];
              chatTimestamps[chatId] = latestMessage?.sendAt || '1970-01-01T00:00:00';
            } catch (err) {
              chatTimestamps[chatId] = '1970-01-01T00:00:00';
              console.error(`Failed to fetch messages for chat ${chatId}:`, err);
            }
          }
        }

        // Map to frontend User interface
        const mappedUsers: User[] = [];
        let idCounter = 1;
        console.log('Admin Chats:', adminChats);
        // Map admin chats (one-on-one)
        adminChats.forEach((item) => {
          const user = item.user;
          const chatId = item.chat?._id || null;
          mappedUsers.push({
            id: user._id,
            name: user.fullName,
            avatar: user.profilePic || `https://i.pravatar.cc/150?img=${idCounter}`,
            online: false, // Update with real online status if available
            chatId,
          });
        });

        // Map team chats (groups)
        teamChats.forEach((item) => {
          const team = item.team;
          const chatId = item.chat?._id || null;
          mappedUsers.push({
            id: idCounter++,
            name: team.name,
            avatar: `https://i.pravatar.cc/150?img=${idCounter}`,
            online: false,
            isGroup: true,
            members: team.members.map((m, index) => ({
              id: idCounter + index,
              name: m.fullName,
              avatar: m.profilePic || `https://i.pravatar.cc/150?img=${idCounter + index}`,
            })),
            chatId,
          });
        });

        // Sort users by latest message timestamp (descending)
        mappedUsers.sort((a, b) => {
          const timeA = chatTimestamps[a.chatId || ''] || '1970-01-01T00:00:00';
          const timeB = chatTimestamps[b.chatId || ''] || '1970-01-01T00:00:00';
          return new Date(timeB).getTime() - new Date(timeA).getTime();
        });

        setUsers(mappedUsers);
        setSelectedUser(mappedUsers[0] || null);
      } catch (err) {
        setError('Failed to load chats or user data. Please try again.');
        console.error('Error fetching chats or user:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentUserAndChats();
  }, []);

  if (!currentUser) {
    return (
      <div className="w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-center items-center text-white p-6">
        <p className="text-red-500">{error || 'Please log in to view chats.'}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-center items-center text-white p-6">
        <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-center items-center text-white p-6">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6">
      <ChatHeader />
      <div className="w-full h-full mt-3.5 bg-[var(--color-background2)] rounded-[16px] border border-[var(--color-stroke)] flex flex-row text-[var(--color-white)] overflow-hidden">
        <ChatSidebar
          onSelectUser={setSelectedUser}
          currentUser={currentUser}
          users={users}
        />
        <ChatContent selectedUser={selectedUser} currentUser={currentUser} />
      </div>
    </div>
  );
};

export default AdminChats;