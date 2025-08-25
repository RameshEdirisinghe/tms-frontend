import React, { useState, useEffect, useRef } from 'react';
import { getTeamChat, getAdminChat, getMessagesByChat, sendMessage, createTeamChat, createAdminChat } from '../../services/chatServices';
import MessageItem from './MessageItem';
import ChatInput from './ChatInput';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import { Spinner } from '@heroui/react';
import axios from 'axios';

interface User {
  id: number;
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

interface Message {
  id: number;
  type: 'sent' | 'received';
  text: string;
  time: string;
  sender?: string;
  delivered?: boolean;
  edited?: boolean;
  deleted?: boolean;
}

interface BackendMessage {
  _id: string;
  sender: BackendUser;
  content: string;
  chat: { _id: string };
  readBy: BackendUser[];
  sendAt: string;
}

interface Chat {
  _id: string;
  chatType: string;
  users: BackendUser[];
  teamId?: { _id: string; name: string };
  isDeleted?: boolean;
}

interface ChatContentProps {
  selectedUser: User | null;
  currentUser: BackendUser;
  onChatCreated?: (userId: number, chatId: string) => void;
}

const ChatContent: React.FC<ChatContentProps> = ({ selectedUser, currentUser, onChatCreated }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Format backend message to frontend Message interface
  const mapToFrontendMessage = (backendMsg: BackendMessage, index: number): Message => {
    const isSent = backendMsg.sender._id === currentUser._id;
    return {
      id: index + 1,
      type: isSent ? 'sent' : 'received',
      text: backendMsg.content,
      time: new Date(backendMsg.sendAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      sender: isSent ? undefined : backendMsg.sender.fullName,
      delivered: isSent,
      edited: false,
      deleted: false,
    };
  };

  // Calculate unread message count
  const calculateUnreadCount = (msgs: BackendMessage[]): number => {
    return msgs.filter((msg) => !msg.readBy.some((u) => u._id === currentUser._id)).length;
  };

  // Fetch or create chat and messages
  useEffect(() => {
    if (!selectedUser) {
      setMessages([]);
      setChatId(null);
      setUnreadCount(0);
      setError(null);
      setLoading(false);
      return;
    }

    const fetchChatAndMessages = async () => {
      setLoading(true);
      setError(null);

      try {
        let newChatId = selectedUser.chatId;
        console.log('Fetching chat for selected user:', selectedUser);

        // If no chatId, create a new chat
        if (!newChatId) {
          console.log('No existing chatId, creating new chat...');
          if (selectedUser.isGroup) {
            const newChat = await createTeamChat(selectedUser.id.toString());
            newChatId = newChat._id;
          } else {
            const newChat = await createAdminChat(currentUser._id, selectedUser.id.toString());
            newChatId = newChat._id;
          }
          setChatId(newChatId);
          setMessages([]);
          setUnreadCount(0);
          onChatCreated?.(selectedUser.id, newChatId);
        } else {
          console.log('Existing chatId found:', newChatId);
          // Verify chat existence
          try {
            setChatId(newChatId);

            // Fetch messages
            try {
              const backendMessages = await getMessagesByChat(chatId);
              const frontendMessages = backendMessages.map(mapToFrontendMessage);
              setMessages(frontendMessages);
              setUnreadCount(calculateUnreadCount(backendMessages));
            } catch (err) {
              if (axios.isAxiosError(err) && err.response?.status === 404) {
                setMessages([]);
                setUnreadCount(0);
                setError('No messages yet.');
              } else {
                throw err;
              }
            }
          } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
              // Chat doesn't exist, create a new one
              console.log('Chat does not exist, creating new chat...');
              if (selectedUser.isGroup) {
                const newChat = await createTeamChat(newChatId);
                newChatId = newChat._id;
              } else {
                const newChat = await createAdminChat(currentUser._id, newChatId);
                newChatId = newChat._id;
              }
              setChatId(newChatId);
              setMessages([]);
              setUnreadCount(0);
              setError('No messages yet.');
              onChatCreated?.(selectedUser.id, newChatId);
            } else {
              throw err;
            }
          }
        }
      } catch (err) {
        setError('Failed to load chat or messages. Please try again.');
        console.error('Error fetching/creating chat/messages:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchChatAndMessages();
  }, [selectedUser, currentUser._id, onChatCreated]);

  // Poll for new messages every 10 seconds
  useEffect(() => {
    if (!chatId) return;

    const fetchMessages = async () => {
      try {
        const backendMessages = await getMessagesByChat(chatId);
        const frontendMessages = backendMessages.map(mapToFrontendMessage);
        setMessages(frontendMessages);
        setUnreadCount(calculateUnreadCount(backendMessages));
      } catch (err) {
        console.error('Failed to refresh messages:', err);
        setError('Failed to refresh messages. Please try again.');
        setTimeout(() => setError(null), 3000);
      }
    };

    fetchMessages();
    const intervalId = setInterval(fetchMessages, 10 * 1000);
    return () => clearInterval(intervalId);
  }, [chatId, currentUser._id]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle click outside for dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleEditMessage = (messageId: number, newText: string) => {
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.id === messageId ? { ...msg, text: newText, edited: true } : msg
      )
    );
  };

  const handleDeleteMessage = (messageId: number, deleteFor: 'self' | 'everyone') => {
    if (deleteFor === 'self') {
      setMessages((prevMessages) => prevMessages.filter((msg) => msg.id !== messageId));
    } else {
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === messageId
            ? { ...msg, deleted: true, text: 'This message was deleted' }
            : msg
        )
      );
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!selectedUser) return;

    try {
      let newChatId = chatId;

      // If no chatId, create a new chat
      if (!newChatId) {
        if (selectedUser.isGroup) {
          const newChat = await createTeamChat(selectedUser.id.toString());
          newChatId = newChat._id;
        } else {
          const newChat = await createAdminChat(currentUser._id, selectedUser.id.toString());
          newChatId = newChat._id;
        }
        setChatId(newChatId);
        onChatCreated?.(selectedUser.id, newChatId);
      }

      const newMessageDto = {
        sender: currentUser._id,
        content: text,
        chat: newChatId,
      };
      const backendMessage = await sendMessage(newMessageDto, selectedUser.isGroup);
      const newMessage: Message = {
        id: messages.length + 1,
        type: 'sent',
        text: backendMessage.content,
        time: new Date(backendMessage.sendAt).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        delivered: true,
        edited: false,
        deleted: false,
      };
      setMessages([...messages, newMessage]);
      setError(null); // Clear "No messages yet" after sending
    } catch (err) {
      setError('Failed to send message or create chat. Please try again.');
      console.error('Error sending message:', err);
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleTyping = () => {
    if (selectedUser) {
      setIsTyping(selectedUser.isGroup ? 'Someone' : selectedUser.name);
      const typingTimeout = setTimeout(() => {
        setIsTyping(null);
      }, 3000);
      return () => clearTimeout(typingTimeout);
    }
  };

  const handleArchiveChat = () => {
    if (selectedUser) {
      console.log(`Archiving chat for ${selectedUser.name}`);
      setIsDropdownOpen(false);
    }
  };

  const handleMuteChat = () => {
    if (selectedUser) {
      console.log(`Muting notifications for ${selectedUser.name}`);
      setIsDropdownOpen(false);
    }
  };

  const handleMarkAsRead = async () => {
    if (selectedUser && chatId) {
      try {
        const backendMessages = await getMessagesByChat(chatId);
        const unreadMessages = backendMessages.filter(
          (msg) => !msg.readBy.some((u) => u._id === currentUser._id)
        );
        for (const msg of unreadMessages) {
          await markMessageAsRead(msg._id, currentUser._id);
        }
        setUnreadCount(0);
        setMessages((prev) => prev.map((msg) => ({ ...msg }))); // Trigger re-render
        console.log(`Marking chat as read for ${selectedUser.name}`);
      } catch (err) {
        setError('Failed to mark messages as read.');
        console.error('Error marking messages as read:', err);
        setTimeout(() => setError(null), 3000);
      }
      setIsDropdownOpen(false);
    }
  };

  const handleMarkAllAsUnread = () => {
    console.log('Marking all chats/messages as unread');
    setIsDropdownOpen(false);
  };

  const getSenderAvatar = (sender: string | undefined) => {
    if (!sender || !selectedUser?.isGroup || !selectedUser.members)
      return selectedUser?.avatar;
    const member = selectedUser.members.find((m) => m.name === sender);
    return member ? member.avatar : 'https://i.pravatar.cc/150?img=0';
  };

  if (!selectedUser) {
    return (
      <div className="w-[70%] h-full flex flex-col items-center justify-center bg-[var(--color-background2)]">
        <p className="text-[var(--color-gray2)] text-[16px]">
          Select a user to start chatting
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-[70%] h-full flex flex-col items-center justify-center bg-[var(--color-background2)]">
        <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-[70%] h-full flex flex-col items-center justify-center bg-[var(--color-background2)]">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-[70%] h-full flex flex-col">
      <div className="w-full h-[60px] bg-[var(--color-background3)] flex flex-row justify-between items-center px-4 border-b border-[var(--color-stroke)]">
        <div className="flex flex-row items-center gap-3">
          {selectedUser.isGroup ? (
            <div className="flex -space-x-2">
              {selectedUser.members?.slice(0, 3).map((member) => (
                <img
                  key={member.id}
                  src={member.avatar}
                  alt={`${member.name}'s avatar`}
                  className="w-8 h-8 rounded-full border-2 border-[var(--color-background3)]"
                />
              ))}
              {selectedUser.members && selectedUser.members.length > 3 && (
                <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-xs text-white">
                  +{selectedUser.members.length - 3}
                </div>
              )}
            </div>
          ) : (
            <div className="relative">
              <img
                src={selectedUser.avatar}
                className="w-10 h-10 rounded-full"
                alt={`${selectedUser.name}'s avatar`}
              />
              {selectedUser.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--color-background3)] animate-pulse"></div>
              )}
            </div>
          )}
          <div className="flex flex-col">
            <p className="text-[var(--color-white)] text-[16px] font-semibold">
              {selectedUser.name}
            </p>
            {selectedUser.isGroup ? (
              <p className="text-[var(--color-gray2)] text-[12px]">
                {selectedUser.members?.map((m) => m.name).join(', ')}
              </p>
            ) : (
              <p className="text-[var(--color-gray2)] text-[12px]">
                {selectedUser.online ? 'Online' : 'Offline'}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-row gap-3">
          <button className="text-[var(--color-gray2)] hover:text-[var(--color-primary)]">
            <MagnifyingGlassIcon className="w-5 h-5" />
          </button>
          <div className="relative" ref={dropdownRef}>
            <button
              className="text-[var(--color-gray2)] mt-1.5 hover:text-[var(--color-primary)]"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-[var(--color-background3)] border border-[var(--color-stroke)] rounded-lg shadow-lg z-10">
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]"
                  onClick={handleArchiveChat}
                >
                  Archive
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]"
                  onClick={handleMuteChat}
                >
                  Mute
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]"
                  onClick={handleMarkAsRead}
                >
                  Mark as Read
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]"
                  onClick={handleMarkAllAsUnread}
                >
                  Mark All as Unread
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[var(--color-background2)]">
        {messages.length === 0 && !error ? (
          <div className="flex-1 flex items-center justify-center text-[var(--color-gray2)]">
            No messages yet.
          </div>
        ) : (
          messages.map((message) => (
            <MessageItem
              key={message.id}
              type={message.type}
              text={message.text}
              time={message.time}
              delivered={message.delivered}
              sender={message.sender}
              showAvatar={selectedUser.isGroup && message.type === 'received'}
              senderAvatar={
                message.type === 'received'
                  ? getSenderAvatar(message.sender)
                  : undefined
              }
              edited={message.edited}
              deleted={message.deleted}
              onEdit={(newText) => handleEditMessage(message.id, newText)}
              onDelete={(deleteFor) => handleDeleteMessage(message.id, deleteFor)}
            />
          ))
        )}
        {isTyping && (
          <div className="flex items-center gap-2">
            <div className="relative">
              <img
                src={
                  selectedUser.isGroup
                    ? 'https://i.pravatar.cc/150?img=0'
                    : selectedUser.avatar
                }
                className="w-8 h-8 rounded-full"
                alt={`${isTyping} typing`}
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[var(--color-background2)]"></div>
            </div>
            <div className="bg-[var(--color-background3)] rounded-[12px] p-3">
              <div className="flex space-x-1">
                <div
                  className="w-2 h-2 bg-[var(--color-gray2)] rounded-full animate-bounce"
                  style={{ animationDelay: '0s' }}
                ></div>
                <div
                  className="w-2 h-2 bg-[var(--color-gray2)] rounded-full animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                ></div>
                <div
                  className="w-2 h-2 bg-[var(--color-gray2)] rounded-full animate-bounce"
                  style={{ animationDelay: '0.4s' }}
                ></div>
              </div>
              <p className="text-[var(--color-gray2)] text-xs">
                {isTyping} is typing...
              </p>
            </div>
          </div>
        )}
      </div>
      <ChatInput onSendMessage={handleSendMessage} onTyping={handleTyping} />
    </div>
  );
};

export default ChatContent;