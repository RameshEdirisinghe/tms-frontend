import api from '../api/axios'; 

// ===================== Interfaces =====================
interface User {
  _id: string;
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
  chat?: string; // optional because new chats may not have it yet
}

interface CreateChatDto {
  chatType: string;
  users: string[];
  teamId?: string;
  isDeleted: boolean;
}

interface Team {
  _id: string;
  name: string;
  members: string[];
}

// ===================== Chat APIs =====================

// Fetch team chat by teamId
export const getTeamChat = async (teamId: string): Promise<Chat> => {
  const { data } = await api.get(`/chat/team/${teamId}`);
  return data;
};

// Fetch admin chat by userId 
export const getAdminChat = async (userId: string): Promise<Chat> => {
  const { data } = await api.get(`/chat/admin/${userId}`);
  return data;
};

// Fetch messages by chatId
export const getMessagesByChat = async (chatId: string): Promise<Message[]> => {
  const { data } = await api.get(`/messages/chat/${chatId}`);
  return data;
};

// Create a team chat
export const createTeamChat = async (teamId: string): Promise<Chat> => {
  const { data: team } = await api.get<Team>(`/teams/${teamId}`);
  const createChatDto: CreateChatDto = {
    chatType: 'Admin_Team',
    users: team.members,
    teamId,
    isDeleted: false,
  };
  const { data } = await api.post('/chat', createChatDto);
  return data;
};

// Create an admin chat
export const createAdminChat = async (
  currentUserId: string, 
  targetUserId: string
): Promise<Chat> => {
  const createChatDto: CreateChatDto = {
    chatType: 'Admin_Dev',
    users: [currentUserId, targetUserId],
    isDeleted: false,
  };
  const { data } = await api.post('/chat', createChatDto);
  return data;
};

export const sendMessage = async (
  dto: CreateMessageDto,
  options: { isGroup?: boolean; teamId?: string; targetUserId?: string }
): Promise<Message> => {
  let chatId = dto.chat;

  try {
    // 🔹 If chat already exists → just send
    if (chatId) {
      const response = await api.post('/messages', dto);
      return response.data;
    }

    // 🔹 No chatId → create chat first
    let newChat;
    if (options.isGroup && options.teamId) {
      newChat = await createTeamChat(options.teamId);
    } else if (!options.isGroup && options.targetUserId) {
      newChat = await createAdminChat(dto.sender, options.targetUserId);
    } else {
      throw new Error('Missing teamId or targetUserId for new chat.');
    }

    // 🔹 Now send message with new chat id
    const updatedDto = { ...dto, chat: newChat._id };
    const response = await api.post('/messages', updatedDto);
    return response.data;
  } catch (error) {
    console.error('sendMessage failed:', error);
    throw error;
  }
};


// Mark message as read 
export const markMessageAsRead = async (messageId: string, userId: string): Promise<void> => {
  await api.patch(`/messages/${messageId}/read`, { userId });
};
