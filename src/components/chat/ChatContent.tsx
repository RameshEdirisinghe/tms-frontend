import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getMessagesByChat, sendMessage, markMessageAsRead } from '../../services/chatServices';
import MessageItem from './MessageItem';
import ChatInput from './ChatInput';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import { Spinner } from '@heroui/react';
import axios from 'axios';

interface User {
  id: number | string;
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
  profilePic?: string;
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
  readBy?: string[];
  _id: string;
}

interface BackendMessage {
  _id: string;
  sender: BackendUser;
  content: string;
  chat: { _id: string };
  readBy: BackendUser[];
  sendAt: string;
}

interface ChatContentProps {
  selectedUser: User | null;
  currentUser: BackendUser;
  onChatCreated?: (userId: number | string, chatId: string) => void;
}

const ChatContent: React.FC<ChatContentProps> = React.memo(({ selectedUser, currentUser, onChatCreated }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const lastMessageIdRef = useRef<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const mapToFrontendMessage = useCallback((backendMsg: BackendMessage, index: number): Message => {
    const isSent = backendMsg.sender._id === currentUser._id;
    return {
      id: index + 1,
      _id: backendMsg._id,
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
      readBy: backendMsg.readBy.map(user => user._id),
    };
  }, [currentUser._id]);

  const calculateUnreadCount = useCallback((msgs: BackendMessage[]): number =>
    msgs.filter((msg) => !msg.readBy.some((u) => u._id === currentUser._id)).length, [currentUser._id]);

  useEffect(() => {
    if (!selectedUser) {
      setMessages([]);
      setChatId(null);
      setUnreadCount(0);
      lastMessageIdRef.current = null;
      return;
    }

    const fetchMessages = async () => {
      setLoading(true);
      try {
        if (selectedUser.chatId) {
          setChatId(selectedUser.chatId);
          const backendMessages = await getMessagesByChat(selectedUser.chatId);
          const mappedMessages = backendMessages.map(mapToFrontendMessage);
          setMessages(mappedMessages);
          setUnreadCount(calculateUnreadCount(backendMessages));
          lastMessageIdRef.current = backendMessages[backendMessages.length - 1]?._id || null;

          // Mark messages as read when opening the chat
          const unreadMessages = backendMessages.filter(
            msg => !msg.readBy.some(u => u._id === currentUser._id)
          );

          await Promise.all(
            unreadMessages.map(async (msg) => {
              try {
                await markMessageAsRead(msg._id, currentUser._id);
              } catch (err) {
                console.error('Failed to mark message as read:', err);
              }
            })
          );
        } else {
          setMessages([]);
          setChatId(null);
          setUnreadCount(0);
          lastMessageIdRef.current = null;
        }
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setMessages([]);
          setUnreadCount(0);
          lastMessageIdRef.current = null;
        } else {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [selectedUser, currentUser._id, mapToFrontendMessage, calculateUnreadCount]);

  useEffect(() => {
    if (!chatId) return;

    const refreshMessages = async () => {
      try {
        const backendMessages = await getMessagesByChat(chatId);
        const lastMessageId = backendMessages[backendMessages.length - 1]?._id || null;
        if (lastMessageId !== lastMessageIdRef.current) {
          setMessages(backendMessages.map(mapToFrontendMessage));
          setUnreadCount(calculateUnreadCount(backendMessages));
          lastMessageIdRef.current = lastMessageId;
        }
      } catch (err) {
        console.error('Failed to refresh messages:', err);
      }
    };

    refreshMessages();
    const intervalId = setInterval(refreshMessages, 10 * 1000);
    return () => clearInterval(intervalId);
  }, [chatId, currentUser._id, mapToFrontendMessage, calculateUnreadCount]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!selectedUser) return;

    try {
      const dto = {
        sender: currentUser._id,
        content: text,
        chat: chatId || '',
      };

      const backendMsg = await sendMessage(dto, {
        isGroup: selectedUser.isGroup,
        teamId: selectedUser.isGroup ? selectedUser.id.toString() : undefined,
        targetUserId: !selectedUser.isGroup ? selectedUser.id.toString() : undefined,
      });

      if (!chatId) {
        setChatId(backendMsg.chat._id);
        if (onChatCreated) {
          onChatCreated(selectedUser.id, backendMsg.chat._id);
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          _id: backendMsg._id,
          type: 'sent',
          text: backendMsg.content,
          time: new Date(backendMsg.sendAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          delivered: true,
          readBy: [currentUser._id],
        },
      ]);
      lastMessageIdRef.current = backendMsg._id;
    } catch (err) {
      console.error(err);
    }
  }, [selectedUser, currentUser._id, chatId, onChatCreated]);

  const handleMarkAsRead = useCallback(async () => {
    if (!chatId) return;
    try {
      const backendMessages = await getMessagesByChat(chatId);
      const unread = backendMessages.filter(
        (m) => !m.readBy.some((u) => u._id === currentUser._id)
      );
      await Promise.all(
        unread.map(async (msg) => await markMessageAsRead(msg._id, currentUser._id))
      );
      setUnreadCount(0);
      setMessages(prev => prev.map(msg => ({
        ...msg,
        readBy: msg.readBy ? [...msg.readBy, currentUser._id] : [currentUser._id]
      })));
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  }, [chatId, currentUser._id]);

  const handleArchiveChat = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  const handleMuteChat = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  const handleMarkAllAsUnread = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  const handleEditMessage = useCallback((id: number, newText: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, text: newText, edited: true } : msg))
    );
  }, []);

  const handleDeleteMessage = useCallback((id: number, deleteFor: 'self' | 'everyone') => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, deleted: true, text: deleteFor === 'everyone' ? 'Message deleted' : msg.text }
          : msg
      )
    );
  }, []);

  const getSenderAvatar = useCallback((sender: string | undefined) => {
    if (!sender || !selectedUser?.isGroup || !selectedUser.members)
      return selectedUser?.avatar;
    const member = selectedUser.members.find((m) => m.name === sender);
    return member ? member.avatar : 'https://i.pravatar.cc/150?img=0';
  }, [selectedUser]);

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
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)]"
                  onClick={handleArchiveChat}
                >
                  Archive
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)]"
                  onClick={handleMuteChat}
                >
                  Mute
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)]"
                  onClick={handleMarkAsRead}
                >
                  Mark as Read
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)]"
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
              senderAvatar={message.type === 'received' ? getSenderAvatar(message.sender) : undefined}
              edited={message.edited}
              deleted={message.deleted}
              readBy={message.readBy}
              currentUserId={currentUser._id}
              onEdit={handleEditMessage}
              onDelete={handleDeleteMessage}
            />
          ))
        )}
      </div>
      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
});

export default ChatContent;