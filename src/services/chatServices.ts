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

// ===================== Message APIs =====================

// Send a new message
export const sendMessage = async (
  dto: CreateMessageDto,
  options: { chatType: 'Admin_Team' | 'Admin_Dev'; teamId?: string; targetUserId?: string }
): Promise<Message> => {
  let chatId = dto.chat;

  try {
    // If chatId is missing, we need to create chat first
    if (!chatId) {
      let newChat: Chat;

      if (options.chatType === 'Admin_Team' && options.teamId) {
        // Try to fetch team chat, if not found -> create
        try {
          newChat = await getTeamChat(options.teamId);
        } catch (error: any) {
          if (error.response?.status === 404) {
            newChat = await createTeamChat(options.teamId);
          } else {
            throw error;
          }
        }
      } else if (options.chatType === 'Admin_Dev' && options.targetUserId) {
        // Try to fetch admin chat, if not found -> create
        try {
          newChat = await getAdminChat(options.targetUserId);
        } catch (error: any) {
          if (error.response?.status === 404) {
            // sender is dto.sender
            newChat = await createAdminChat(dto.sender, options.targetUserId);
          } else {
            throw error;
          }
        }
      } else {
        throw new Error('Invalid chat creation options');
      }

      chatId = newChat._id;
    }

    // Send message with chatId
    const updatedDto = { ...dto, chat: chatId };
    const { data } = await api.post('/messages', updatedDto);
    return data;

  } catch (err) {
    console.error('Error sending message:', err);
    throw err;
  }
};

// Mark message as read 
export const markMessageAsRead = async (messageId: string, userId: string): Promise<void> => {
  await api.patch(`/messages/${messageId}/read`, { userId });
};
