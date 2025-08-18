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

// Send a new message
export const sendMessage = async (dto: CreateMessageDto): Promise<Message> => {
  const response = await api.post('/messages', dto);
  return response.data;
};

// Mark message as read 
export const markMessageAsRead = async (messageId: string, userId: string): Promise<void> => {
  await api.patch(`/messages/${messageId}/read`, { userId });
};