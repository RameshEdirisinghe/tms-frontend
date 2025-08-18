import { useState, useRef, useEffect, FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { Spinner } from '@heroui/react';
import ChatMethodDropdown from '../ChatMethodDropdown.tsx';
import {
  getTeamChat,
  getAdminChat,
  getMessagesByChat,
  sendMessage,
} from '../../services/chatServices.ts';
import axios from 'axios';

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
}

interface ChatBoxProps {
  currentUser: {
    _id: string;
    userId: string;
    email: string;
    fullName: string;
  };
  teamId?: string;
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

// Helper to format ISO date to 'MMM d, YYYY'
const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

// Helper to format ISO date to 'HH:mm'
const formatTime = (isoString: string): string => {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

// Map backend messages to frontend format
const mapToFrontendMessages = (
  backendMessages: any[],
  currentUserId: string,
  currentUser: ChatBoxProps['currentUser']
): Message[] => {
  return backendMessages.map((msg, index) => {
    const isCurrentUser = msg.sender._id === currentUserId || msg.sender === currentUserId;
    return {
      id: index + 1, // Using index for simplicity; could use msg._id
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

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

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
          setAdminMessages(mapToFrontendMessages(adminBackendMsgs, currentUser._id, currentUser));
        } catch (err) {
          if (axios.isAxiosError(err) && err.response?.status === 404) {
            setNoAdminMessage('No messages on admin side');
            setAdminMessages([]);
          } else {
            throw err;
          }
        }

        if (!teamId) {
          setNoTeamMessage('You are not in any team');
          setTeamMessages([]);
        } else {
          try {
            const teamChat = await getTeamChat(teamId);
            setTeamChatId(teamChat._id);
            const teamBackendMsgs = await getMessagesByChat(teamChat._id);
            setTeamMessages(mapToFrontendMessages(teamBackendMsgs, currentUser._id, currentUser));
          } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
              setNoTeamMessage('No messages on team side');
              setTeamMessages([]);
            } else {
              throw err;
            }
          }
        }
      } catch (err) {
        setError('Failed to load chats or messages. Please try again.');
        console.error('Error fetching chats/messages:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchChatsAndMessages();
  }, [currentUser._id, teamId]);

  const handleSend = async () => {
    if (!input.trim() || !currentChatId) return;

    try {
      const dto = {
        sender: currentUser._id,
        content: input,
        chat: currentChatId,
      };
      console.log('Sending message with DTO:', dto); // Debugging
      const newBackendMsg = await sendMessage(dto);
      console.log('Received new message:', newBackendMsg); // Debugging

      // Construct the new message using currentUser data to ensure correct sender
      const newMsg: Message = {
        id: (messages.length + 1), // Increment ID based on current messages
        text: input,
        sender: 'user',
        senderInfo: {
          _id: currentUser._id,
          userId: currentUser.userId,
          email: currentUser.email,
          fullName: currentUser.fullName,
        },
        date: formatDate(new Date().toISOString()),
        time: formatTime(new Date().toISOString()),
      };
      setMessages((prev) => [...prev, newMsg]);

      setInput('');
      if (inputRef.current) inputRef.current.style.height = 'auto';
    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to send message. Please try again.');
    }
  };

  const messages = selectedOption === 'Team' ? teamMessages : adminMessages;
  const setMessages = selectedOption === 'Team' ? setTeamMessages : setAdminMessages;
  const currentChatId = selectedOption === 'Team' ? teamChatId : adminChatId;
  const noMessagesText = selectedOption === 'Team' ? noTeamMessage : noAdminMessage;

  useEffect(() => {
    if (!switchingChat && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, switchingChat]);

  return (
    <div className="w-full max-w-md h-[500px] bg-background2 rounded-[16px] border border-stroke flex flex-col overflow-hidden">
      {/* Chat Header */}
      <div className="px-3 pt-3 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-white text-xl font-semibold">
            Chat with {selectedOption}
          </h1>
          <ChatMethodDropdown
            options={['Team', 'Admin']}
            value={selectedOption}
            onChange={(val) => {
              setSwitchingChat(true);
              setSelectedOption(val as 'Team' | 'Admin');
              setTimeout(() => setSwitchingChat(false), 700);
            }}
          />
        </div>
        <div className="border-b border-stroke"></div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 pb-4 pt-2 flex flex-col gap-2 scrollbar-thin"
      >
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
          </div>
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

      {/* Input */}
      {!loading && !error && (
        <div className="mb-3 mx-3 p-2 flex items-end gap-1 bg-background3 border border-gray3 rounded-2xl">
          <textarea
            ref={inputRef}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 rounded-2xl text-white placeholder-gray2 resize-none focus:outline-none overflow-hidden"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              requestAnimationFrame(() => {
                e.target.style.height = 'auto';
                e.target.style.height = `${e.target.scrollHeight}px`;
              });
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            rows={1}
          />
          <button
            onClick={handleSend}
            className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center hover:bg-primaryShade transition-all text-white"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatBox;