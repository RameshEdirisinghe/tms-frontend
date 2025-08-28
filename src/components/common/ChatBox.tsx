import { useState, useRef, useEffect, FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { Spinner } from '@heroui/react';
import { MdAdminPanelSettings } from "react-icons/md";
import { RiTeamFill } from "react-icons/ri";
import {
  getTeamChat,
  getAdminChat,
  getMessagesByChat,
  sendMessage,
  markMessageAsRead,
} from '../../services/chatServices.ts';
import axios from 'axios';
import ChatBoxSkeleton from '../skeleton/chatBoxSkeleton.tsx';

interface Sender {
  _id: string;
  userId?: string;
  email: string;
  fullName: string;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'other';
  senderInfo?: Sender;
  date: string;
  time?: string;
  readBy: string[];
  _id: string;
}

interface ChatBoxProps {
  currentUser: {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
  };
  teamId?: string | null;
}

const COLORS = [
  '#F87171',
  '#FBBF24',
  '#34D399',
  '#60A5FA',
  '#A78BFA',
  '#F472B6',
  '#FCD34D',
];

const getColorForName = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % COLORS.length;
  return COLORS[index];
};

const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const formatTime = (isoString: string): string => {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

const mapToFrontendMessages = (
  backendMessages: any[],
  currentUserId: string,
  currentUser: ChatBoxProps['currentUser']
): Message[] => {
  return backendMessages.map((msg, index) => {
    const isCurrentUser = msg.sender._id === currentUserId || msg.sender === currentUserId;
    return {
      id: index + 1,
      _id: msg._id,
      text: msg.content,
      sender: isCurrentUser ? 'user' : 'other',
      senderInfo: isCurrentUser
        ? {
            _id: currentUser._id,
            userId: currentUser.userId,
            email: currentUser.email,
            fullName: currentUser.fullName,
          }
        : {
            _id: msg.sender._id || msg.sender,
            userId: msg.sender.userId || '',
            email: msg.sender.email || 'unknown@example.com',
            fullName: msg.sender.fullName || 'Unknown',
          },
      date: formatDate(msg.sendAt),
      time: formatTime(msg.sendAt),
      readBy: msg.readBy ? msg.readBy.map((user: any) => user._id) : [],
    };
  });
};

const ChatBox: FC<ChatBoxProps> = ({ currentUser, teamId }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [teamMessages, setTeamMessages] = useState<Message[]>([]);
  const [adminMessages, setAdminMessages] = useState<Message[]>([]);
  const [teamChatId, setTeamChatId] = useState<string | null>(null);
  const [adminChatId, setAdminChatId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [selectedOption, setSelectedOption] = useState<'Team' | 'Admin'>('Team');
  const [switchingChat, setSwitchingChat] = useState(false);
  const [noTeamMessage, setNoTeamMessage] = useState<string | null>(null);
  const [noAdminMessage, setNoAdminMessage] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);
  const [teamUnreadCount, setTeamUnreadCount] = useState(0);
  const [adminUnreadCount, setAdminUnreadCount] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const calculateUnreadCount = (messages: Message[], currentUserId: string): number => {
    const lastReadIndex = messages
      .slice()
      .reverse()
      .findIndex(msg => msg.readBy.includes(currentUserId));
    const lastReadPosition = lastReadIndex === -1 ? -1 : messages.length - 1 - lastReadIndex;
    return messages
      .slice(lastReadPosition + 1)
      .filter(msg => !msg.readBy.includes(currentUserId)).length;
  };

  const currentChatId = selectedOption === 'Team' ? teamChatId : adminChatId;
  const messages = selectedOption === 'Team' ? teamMessages : adminMessages;
  const setMessages = selectedOption === 'Team' ? setTeamMessages : setAdminMessages;
  const noMessagesText = selectedOption === 'Team' ? noTeamMessage : noAdminMessage;

  useEffect(() => {
    const fetchChatsAndMessages = async () => {
      setLoading(true);
      setError(null);
      setNoTeamMessage(null);
      setNoAdminMessage(null);

      try {
        try {
          const adminChat = await getAdminChat(currentUser._id);
          setAdminChatId(adminChat._id);
          const adminBackendMsgs = await getMessagesByChat(adminChat._id);
          const mappedAdminMsgs = mapToFrontendMessages(adminBackendMsgs, currentUser._id, currentUser);
          setAdminMessages(mappedAdminMsgs);
          setAdminUnreadCount(calculateUnreadCount(mappedAdminMsgs, currentUser._id));
        } catch (err) {
          if (axios.isAxiosError(err) && err.response?.status === 404) {
            setNoAdminMessage('No messages on admin side');
            setAdminMessages([]);
            setAdminUnreadCount(0);
          } else {
            throw err;
          }
        }

        if (!teamId) {
          setNoTeamMessage('You are not assigned to any team yet');
          setTeamMessages([]);
          setTeamUnreadCount(0);
          setTeamChatId(null);
        } else {
          try {
            const teamChat = await getTeamChat(teamId);
            setTeamChatId(teamChat._id);
            const teamBackendMsgs = await getMessagesByChat(teamChat._id);
            const mappedTeamMsgs = mapToFrontendMessages(teamBackendMsgs, currentUser._id, currentUser);
            setTeamMessages(mappedTeamMsgs);
            setTeamUnreadCount(calculateUnreadCount(mappedTeamMsgs, currentUser._id));
          } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
              setNoTeamMessage('No messages yet');
              setTeamMessages([]);
              setTeamUnreadCount(0);
              setTeamChatId(null);
            } else {
              throw err;
            }
          }
        }
      } catch (err) {
        console.error('Error fetching chats/messages:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchChatsAndMessages();
  }, [currentUser._id, teamId]);

  useEffect(() => {
    if (!adminChatId && !teamChatId) return;

    const refreshMessages = async () => {
      // Track scroll position to maintain or scroll to bottom
      const scrollPosition = scrollRef.current?.scrollTop || 0;
      const isScrolledToBottom =
        scrollRef.current &&
        scrollPosition + scrollRef.current.clientHeight >= scrollRef.current.scrollHeight - 10;

      // Refresh team chat messages
      if (teamChatId) {
        try {
          const teamBackendMsgs = await getMessagesByChat(teamChatId);
          const mappedTeamMsgs = mapToFrontendMessages(teamBackendMsgs, currentUser._id, currentUser);
          setTeamMessages(mappedTeamMsgs);
          setTeamUnreadCount(calculateUnreadCount(mappedTeamMsgs, currentUser._id));
        } catch (err) {
          if (axios.isAxiosError(err) && err.response?.status === 404) {
            setTeamMessages([]);
            setTeamUnreadCount(0);
            setNoTeamMessage('No messages yet');
          } else {
            console.error('Failed to refresh team chat messages:', err);
            setTimeout(() => setError(null), 3000);
          }
        }
      }

      // Refresh admin chat messages
      if (adminChatId) {
        try {
          const adminBackendMsgs = await getMessagesByChat(adminChatId);
          const mappedAdminMsgs = mapToFrontendMessages(adminBackendMsgs, currentUser._id, currentUser);
          setAdminMessages(mappedAdminMsgs);
          setAdminUnreadCount(calculateUnreadCount(mappedAdminMsgs, currentUser._id));
        } catch (err) {
          if (axios.isAxiosError(err) && err.response?.status === 404) {
            setAdminMessages([]);
            setAdminUnreadCount(0);
            setNoAdminMessage('No messages on admin side');
          } else {
            console.error('Failed to refresh admin chat messages:', err);
            setTimeout(() => setError(null), 3000);
          }
        }
      }

      // Restore scroll position or scroll to bottom
      if (scrollRef.current && currentChatId) {
        if (isScrolledToBottom) {
          scrollRef.current.scrollTo({
            top: scrollRef.current.scrollHeight,
            behavior: 'smooth',
          });
        } else {
          scrollRef.current.scrollTop = scrollPosition;
        }
      }
    };

    // Initial fetch
    refreshMessages();
    // Poll every 10 seconds
    const intervalId = setInterval(refreshMessages, 10 * 1000);
    return () => clearInterval(intervalId);
  }, [currentUser._id, adminChatId, teamChatId]);

  useEffect(() => {
    if (!currentChatId || switchingChat) return;

    const markLastUnreadMessage = async () => {
      const messagesToUpdate = (selectedOption === 'Team' ? teamMessages : adminMessages)
        .slice()
        .reverse()
        .filter(msg => !msg.readBy.includes(currentUser._id));

      const lastUnreadMessage = messagesToUpdate[0];

      if (lastUnreadMessage) {
        try {
          await markMessageAsRead(lastUnreadMessage._id, currentUser._id);
          const updatedMessages = (selectedOption === 'Team' ? teamMessages : adminMessages).map(msg =>
            msg._id === lastUnreadMessage._id
              ? { ...msg, readBy: [...msg.readBy, currentUser._id] }
              : msg
          );

          if (selectedOption === 'Team') {
            setTeamMessages(updatedMessages);
            setTeamUnreadCount(calculateUnreadCount(updatedMessages, currentUser._id));
          } else {
            setAdminMessages(updatedMessages);
            setAdminUnreadCount(calculateUnreadCount(updatedMessages, currentUser._id));
          }
        } catch (err) {
          console.error('Failed to mark message as read:', err);
          setTimeout(() => setError(null), 3000);
        }
      }
    };

    markLastUnreadMessage();
  }, [selectedOption, currentChatId, currentUser._id, teamMessages, adminMessages, switchingChat]);

  const handleSend = async () => {
    if (!input.trim()) return;

    try {
      let chatId = currentChatId;
      let options: { isGroup?: boolean; teamId?: string; targetUserId?: string } = {};

      if (selectedOption === 'Team') {
        if (!teamId) {
          setError('No team available to send message');
          setTimeout(() => setError(null), 3000);
          return;
        }

        if (!chatId) {
          // First message in team chat
          options = { isGroup: true, teamId };
        }
      } else {
        if (!chatId) {
          // First message in admin chat (in case admin chat doesn’t exist yet)
          options = { isGroup: false, targetUserId: 'ADMIN_USER_ID' }; 
          // ^ you might want to pass your actual admin userId here
        }
      }

      const dto = {
        sender: currentUser._id,
        content: input,
        chat: chatId ?? undefined,
      };

      const newBackendMsg = await sendMessage(dto, options);

      const newMsg: Message = {
        id: messages.length + 1,
        _id: newBackendMsg._id,
        text: newBackendMsg.content,
        sender: 'user',
        senderInfo: {
          _id: currentUser._id,
          userId: currentUser.userId,
          email: currentUser.email,
          fullName: currentUser.fullName,
        },
        date: formatDate(newBackendMsg.sendAt),
        time: formatTime(newBackendMsg.sendAt),
        readBy: newBackendMsg.readBy
          ? newBackendMsg.readBy.map((user: any) => user._id)
          : [currentUser._id],
      };

      setMessages((prev) => [...prev, newMsg]);

      if (selectedOption === 'Team' && !teamChatId) {
        try {
          const teamChat = await getTeamChat(teamId!);
          setTeamChatId(teamChat._id);
          setNoTeamMessage(null);
        } catch (err) {
          console.error('Failed to fetch new team chat:', err);
          setError('Failed to initialize team chat. Please try again.');
          setTimeout(() => setError(null), 3000);
        }
      }

      if (selectedOption === 'Team') {
        setTeamUnreadCount(calculateUnreadCount([...teamMessages, newMsg], currentUser._id));
      } else {
        setAdminUnreadCount(calculateUnreadCount([...adminMessages, newMsg], currentUser._id));
      }

      setInput('');
      if (inputRef.current) inputRef.current.style.height = 'auto';
    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to send message. Please try again.');
      setTimeout(() => setError(null), 3000);
    }
  };


  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>, text: string) => {
    setTooltip({
      text,
      x: e.clientX + 10,
      y: e.clientY + 10,
    });
  };

  const handleMouseEnter = (text: string) => {
    setTooltip((prev) => (prev ? prev : { text, x: 0, y: 0 }));
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  useEffect(() => {
    if (!switchingChat && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, switchingChat]);

  return (
    <div className="w-full max-w-md grow bg-background2 rounded-[16px] border border-stroke flex flex-col overflow-hidden">
      <div className="px-3 pt-3 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-white text-xl font-semibold">
            Chat with {selectedOption}
          </h1>
          <div className="flex gap-2">
            <div className="relative">
              <button
                onClick={() => {
                  setSwitchingChat(true);
                  setSelectedOption('Team');
                  setTimeout(() => setSwitchingChat(false), 700);
                }}
                onMouseMove={(e) => handleMouseMove(e, 'Team Chat')}
                onMouseEnter={() => handleMouseEnter('Team Chat')}
                onMouseLeave={handleMouseLeave}
                className={`w-10 h-10 rounded-full border-2 ${
                  selectedOption === 'Team'
                    ? 'border-primary bg-primary'
                    : 'border-gray3 bg-background3'
                } flex items-center justify-center transition-all`}
              >
                <RiTeamFill color='#FFFFFF' size={24} />
              </button>
              {teamUnreadCount > 0 && (
                <span className="absolute top-[-4px] right-[-4px] bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {teamUnreadCount}
                </span>
              )}
            </div>
            <div className="relative">
              <button
                onClick={() => {
                  setSwitchingChat(true);
                  setSelectedOption('Admin');
                  setTimeout(() => setSwitchingChat(false), 700);
                }}
                onMouseMove={(e) => handleMouseMove(e, 'Admin Chat')}
                onMouseEnter={() => handleMouseEnter('Admin Chat')}
                onMouseLeave={handleMouseLeave}
                className={`w-10 h-10 rounded-full border-2 ${
                  selectedOption === 'Admin'
                    ? 'border-primary bg-primary'
                    : 'border-gray3 bg-background3'
                } flex items-center justify-center transition-all`}
              >
                <MdAdminPanelSettings color='#FFFFFF' size={24} />
              </button>
              {adminUnreadCount > 0 && (
                <span className="absolute top-[-4px] right-[-4px] bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {adminUnreadCount}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="border-b border-stroke"></div>
      </div>

      {tooltip && (
        <div
          className="fixed bg-primary text-white text-xs rounded py-1 px-2 z-50 transition-opacity duration-200"
          style={{ top: tooltip.y, left: tooltip.x }}
        >
          {tooltip.text}
        </div>
      )}

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 pb-4 pt-2 flex flex-col gap-2 scrollbar-thin"
      >
        {loading ? (
          <ChatBoxSkeleton />
        ) : error ? (
          <div className="flex-1 flex items-center justify-center text-red-500">
            {error}
          </div>
        ) : noMessagesText ? (
          <div className="flex-1 flex items-center justify-center text-gray2">
            {noMessagesText}
          </div>
        ) : messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray2">
            No messages yet.
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={msg.id} className="flex flex-col gap-1 self-stretch">
              {(index === 0 || messages[index - 1].date !== msg.date) && (
                <div className="text-gray2 text-xs text-center my-2">
                  {(() => {
                    const msgDate = new Date(msg.date);
                    const today = new Date();
                    const isToday =
                      msgDate.getDate() === today.getDate() &&
                      msgDate.getMonth() === today.getMonth() &&
                      msgDate.getFullYear() === today.getFullYear();
                    return isToday ? 'Today' : msg.date;
                  })()}
                </div>
              )}

              <div
                className={`relative max-w-[80%] px-4 py-2 mb-2 rounded-xl text-sm break-words whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-primary text-white self-end'
                    : 'bg-background3 border border-gray3 text-gray1 self-start'
                }`}
              >
                {selectedOption === 'Team' && msg.senderInfo && msg.sender !== 'user' && (
                  <span
                    className="block mb-1 text-xs"
                    style={{
                      color: getColorForName(msg.senderInfo.fullName.split(' ')[0]),
                    }}
                  >
                    {msg.senderInfo.fullName.split(' ')[0]}
                  </span>
                )}
                <span className="block">{msg.text}</span>
                {msg.time && (
                  <span
                    className={`text-gray2 text-xs mt-1 block ${
                      msg.sender === 'user' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {msg.time}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

        <div className="mb-3 mx-3 p-2 flex items-end gap-1 bg-background3 border border-gray3 rounded-2xl">
        <textarea
          ref={inputRef}
          placeholder={loading ? "Loading chats..." : "Type a message..."}
          className="flex-1 px-3 py-2 rounded-2xl text-white placeholder-gray2 resize-none focus:outline-none overflow-hidden"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            requestAnimationFrame(() => {
              e.target.style.height = "auto";
              e.target.style.height = `${e.target.scrollHeight}px`;
            });
          }}
          onKeyDown={(e) => {
            if (
              !loading &&
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={1}
          disabled={
            loading ||
            (selectedOption === "Team" &&
              noMessagesText === "You are not assigned to any team yet")
          }
        />
        <button
          onClick={handleSend}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            loading
              ? "bg-primary hover:bg-primaryShade text-white cursor-not-allowed opacity-30"
              : "bg-primary hover:bg-primaryShade text-white"
          }`}
          disabled={
            loading ||
            (selectedOption === "Team" &&
              noMessagesText === "You are not assigned to any team yet")
          }
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
