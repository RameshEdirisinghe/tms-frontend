import api from '../api/axios'; 

interface User {
  _id: string;
  userId?: string;
  email: string;
  fullName: string;
  userRole?: string;
}

interface Chat {
  _id: string;
  chatType: string;
  users: User[];
  teamId?: {
    _id: string;
    name: string;
  };
  isDeleted?: boolean;
}

interface Message {
  _id: string;
  sender: User;
  content: string;
  chat: { _id: string };
  readBy: User[];
  sendAt: string; 
}

interface CreateMessageDto {
  sender: string; 
  content: string;
  chat: string; 
}

interface CreateChatDto {
  chatType: string;
  users: string[];
  teamId: string;
  isDeleted: boolean;
}

interface Team {
  _id: string;
  name: string;
  members: string[];
}

// Fetch team chat by teamId
export const getTeamChat = async (teamId: string): Promise<Chat> => {
  const response = await api.get(`/chat/team/${teamId}`);
  return response.data;
};

// Fetch admin chat by userId 
export const getAdminChat = async (userId: string): Promise<Chat> => {
  const response = await api.get(`/chat/admin/${userId}`);
  return response.data;
};

// Fetch messages by chatId
export const getMessagesByChat = async (chatId: string): Promise<Message[]> => {
  const response = await api.get(`/messages/chat/${chatId}`);
  return response.data;
};

// Create a team chat
export const createTeamChat = async (teamId: string): Promise<Chat> => {
  const teamResponse = await api.get(`/teams/${teamId}`);
  const team: Team = teamResponse.data;
  const createChatDto: CreateChatDto = {
    chatType: 'Admin_Team',
    users: team.members,
    teamId,
    isDeleted: false,
  };
  const response = await api.post('/chat', createChatDto);
  return response.data;
};

// Send a new message
export const sendMessage = async (dto: CreateMessageDto , teamId: string): Promise<Message> => {
  let chatId = dto.chat;
  try {
    await getTeamChat(teamId);
  } catch (error) {
    if (error.response?.status === 404) {
      const newChat = await createTeamChat(chatId);
      chatId = newChat._id;
    } else {
      throw error;
    }
  }
  const updatedDto = { ...dto, chat: chatId };
  const response = await api.post('/messages', updatedDto);
  return response.data;
};

// Mark message as read 
export const markMessageAsRead = async (messageId: string, userId: string): Promise<void> => {
  await api.patch(`/messages/${messageId}/read`, { userId });
};