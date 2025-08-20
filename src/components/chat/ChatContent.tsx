import React, { useState, useEffect, useRef } from 'react'
import MessageItem from './MessageItem'
import ChatInput from './ChatInput'
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid'
interface User {
  id: number
  name: string
  avatar: string
  online: boolean
  isGroup?: boolean
  members?: { id: number; name: string; avatar: string }[]
}

interface Message {
  id: number
  type: 'sent' | 'received'
  text: string
  time: string
  sender?: string
  delivered?: boolean
  edited?: boolean
  deleted?: boolean
}

const chatData: Record<number, Message[]> = {
  1: [
    {
      id: 1,
      type: 'received',
      text: "Hey team, how's the project going?",
      time: '10:15 AM',
      sender: 'Sarah Johnson'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Awesome, can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'Sarah Johnson'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'Sarah Johnson'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'Sarah Johnson'
    }
  ],
  2: [
    {
      id: 1,
      type: 'received',
      text: "Hey, how's the project going?",
      time: '10:15 AM',
      sender: 'Michael Chen'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'Michael Chen'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'Michael Chen'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'Michael Chen'
    }
  ],
  3: [
    {
      id: 1,
      type: 'received',
      text: "Hey team, how's the project going?",
      time: '10:15 AM',
      sender: 'Emma Wilson'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'Emma Wilson'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'Emma Wilson'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'Emma Wilson'
    }
  ],
  4: [
    {
      id: 1,
      type: 'received',
      text: "Hey team, how's the project going?",
      time: '10:15 AM',
      sender: 'James Brown'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Awesome, can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'James Brown'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'James Brown'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'James Brown'
    }
  ],
  5: [
    {
      id: 1,
      type: 'received',
      text: "Hey team, how's the project going?",
      time: '10:15 AM',
      sender: 'Lisa Davis'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Awesome, can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'Lisa Davis'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'Lisa Davis'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'Lisa Davis'
    }
  ],
  6: [
    {
      id: 1,
      type: 'received',
      text: "Hey, how's the project going?",
      time: '10:15 AM',
      sender: 'Robert Taylor'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'Robert Taylor'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'Robert Taylor'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'Robert Taylor'
    }
  ],
  7: [
    {
      id: 1,
      type: 'received',
      text: "Hey team, how's the project going?",
      time: '10:15 AM',
      sender: 'Sarah Johnson'
    },
    {
      id: 2,
      type: 'sent',
      text: 'All good here! Just finished the UI design.',
      time: '10:16 AM',
      delivered: true
    },
    {
      id: 3,
      type: 'received',
      text: 'Can you share the latest mockups?',
      time: '10:18 AM',
      sender: 'Lisa Davis'
    },
    {
      id: 4,
      type: 'sent',
      text: 'Sure, just uploaded them to the shared drive.',
      time: '10:20 AM',
      delivered: true
    },
    {
      id: 5,
      type: 'received',
      text: 'Thanks! Looking great so far.',
      time: '10:22 AM',
      sender: 'Robert Taylor'
    },
    {
      id: 6,
      type: 'received',
      text: 'Can we schedule a review meeting?',
      time: '10:25 AM',
      sender: 'James Brown'
    }
  ]
}

interface ChatContentProps {
  selectedUser: User | null
}

const ChatContent: React.FC<ChatContentProps> = ({ selectedUser }) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState<string | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (selectedUser) {
      setMessages(chatData[selectedUser.id] || [])
      setIsTyping(null)
    }
  }, [selectedUser])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleEditMessage = (messageId: number, newText: string) => {
    setMessages(prevMessages =>
      prevMessages.map(msg =>
        msg.id === messageId ? { ...msg, text: newText, edited: true } : msg
      )
    )
  }

  const handleDeleteMessage = (
    messageId: number,
    deleteFor: 'self' | 'everyone'
  ) => {
    if (deleteFor === 'self') {
      setMessages(prevMessages =>
        prevMessages.filter(msg => msg.id !== messageId)
      )
    } else {
      setMessages(prevMessages =>
        prevMessages.map(msg =>
          msg.id === messageId
            ? { ...msg, deleted: true, text: 'This message was deleted' }
            : msg
        )
      )
    }
  }

  const handleSendMessage = (text: string) => {
    if (selectedUser) {
      const newMessage: Message = {
        id: messages.length + 1,
        type: 'sent',
        text,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        }),
        delivered: true
      }
      setMessages([...messages, newMessage])
      chatData[selectedUser.id] = [
        ...(chatData[selectedUser.id] || []),
        newMessage
      ]
    }
  }

  const handleTyping = () => {
    if (selectedUser) {
      setIsTyping(selectedUser.isGroup ? 'Someone' : selectedUser.name)
      const typingTimeout = setTimeout(() => {
        setIsTyping(null)
      }, 3000)
      return () => clearTimeout(typingTimeout)
    }
  }

  const handleArchiveChat = () => {
    if (selectedUser) {
      console.log(`Archiving chat for ${selectedUser.name}`)
      setIsDropdownOpen(false)
    }
  }

  const handleMuteChat = () => {
    if (selectedUser) {
      console.log(`Muting notifications for ${selectedUser.name}`)
      setIsDropdownOpen(false)
    }
  }

  const handleMarkAsRead = () => {
    if (selectedUser) {
      console.log(`Marking chat as read for ${selectedUser.name}`)
      setIsDropdownOpen(false)
    }
  }

  const handleMarkAllAsUnread = () => {
    console.log('Marking all chats/messages as unread')
    setIsDropdownOpen(false)
  }

  const getSenderAvatar = (sender: string | undefined) => {
    if (!sender || !selectedUser?.isGroup || !selectedUser.members)
      return selectedUser?.avatar
    const member = selectedUser.members.find(m => m.name === sender)
    return member ? member.avatar : 'https://i.pravatar.cc/150?img=0'
  }

  if (!selectedUser) {
    return (
      <div className='w-[70%] h-full flex flex-col items-center justify-center bg-[var(--color-background2)]'>
        <p className='text-[var(--color-gray2)] text-[16px]'>
          Select a user to start chatting
        </p>
      </div>
    )
  }

  return (
    <div className='w-[70%] h-full flex flex-col'>
      <div className='w-full h-[60px] bg-[var(--color-background3)] flex flex-row justify-between items-center px-4 border-b border-[var(--color-stroke)]'>
        <div className='flex flex-row items-center gap-3'>
          {selectedUser.isGroup ? (
            <div className='flex -space-x-2'>
              {selectedUser.members?.slice(0, 3).map(member => (
                <img
                  key={member.id}
                  src={member.avatar}
                  alt={`${member.name}'s avatar`}
                  className='w-8 h-8 rounded-full border-2 border-[var(--color-background3)]'
                />
              ))}
              {selectedUser.members && selectedUser.members.length > 3 && (
                <div className='w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-xs text-white'>
                  +{selectedUser.members.length - 3}
                </div>
              )}
            </div>
          ) : (
            <div className='relative'>
              <img
                src={selectedUser.avatar}
                className='w-10 h-10 rounded-full'
                alt={`${selectedUser.name}'s avatar`}
              />
              {selectedUser.online && (
                <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--color-background3)] animate-pulse'></div>
              )}
            </div>
          )}
          <div className='flex flex-col '>
            <p className='text-[var(--color-white)] text-[16px] font-semibold'>
              {selectedUser.name}
            </p>
            {selectedUser.isGroup ? (
              <p className='text-[var(--color-gray2)] text-[12px]  '>
                {selectedUser.members?.map(m => m.name).join(', ')}
              </p>
            ) : (
              <p className='text-[var(--color-gray2)] text-[12px]'>
                {selectedUser.online ? 'Online' : 'Offline'}
              </p>
            )}
          </div>
        </div>
        <div className='flex flex-row gap-3 '>
          <button className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'>
            <MagnifyingGlassIcon className='w-5 h-5' />
          </button>
          <div className='relative' ref={dropdownRef}>
            <button
              className='text-[var(--color-gray2)]  mt-1.5  hover:text-[var(--color-primary)]'
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <svg className='w-5 h-5' fill='currentColor'  viewBox='0 0 24 24'>

                <path d='M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z' />
              </svg>
            </button>
            {isDropdownOpen && (
              <div className='absolute right-0 mt-1 w-40 bg-[var(--color-background3)] border border-[var(--color-stroke)] rounded-lg shadow-lg z-10'>
                <button
                  className='w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]'
                  onClick={handleArchiveChat}
                >
                  Archive
                </button>
                <button
                  className='w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]'
                  onClick={handleMuteChat}
                >
                  Mute
                </button>
                <button
                  className='w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]'
                  onClick={handleMarkAsRead}
                >
                  Mark as Read
                </button>
                <button
                  className='w-full text-left px-4 py-2 text-sm text-[var(--color-white)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]'
                  onClick={handleMarkAllAsUnread}
                >
                  Mark All as Unread
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className='flex-1 overflow-y-auto p-4 space-y-4 bg-[var(--color-background2)]'>
        {messages.map(message => (
          <MessageItem
            key={message.id}
            type={message.type}
            text={message.text}
            time={message.time}
            delivered={message.delivered}
            sender={message.sender}
            // Only show avatar for group chats and received messages
            showAvatar={selectedUser.isGroup && message.type === 'received'}
            senderAvatar={
              message.type === 'received'
                ? getSenderAvatar(message.sender)
                : undefined
            }
            edited={message.edited}
            deleted={message.deleted}
            onEdit={newText => handleEditMessage(message.id, newText)}
            onDelete={deleteFor => handleDeleteMessage(message.id, deleteFor)}
          />
        ))}
        {isTyping && (
          <div className='flex items-center gap-2'>
            <div className='relative'>
              <img
                src={
                  selectedUser.isGroup
                    ? 'https://i.pravatar.cc/150?img=0'
                    : selectedUser.avatar
                }
                className='w-8 h-8 rounded-full'
                alt={`${isTyping} typing`}
              />
              <div className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[var(--color-background2)]'></div>
            </div>
            <div className='bg-[var(--color-background3)] rounded-[12px] p-3'>
              <div className='flex space-x-1'>
                <div
                  className='w-2 h-2 bg-[var(--color-gray2)] rounded-full animate-bounce'
                  style={{ animationDelay: '0s' }}
                ></div>
                <div
                  className='w-2 h-2 bg-[var(--color-gray2)] rounded-full animate-bounce'
                  style={{ animationDelay: '0.2s' }}
                ></div>
                <div
                  className='w-2 h-2 bg-[var(--color-gray2)] rounded-full animate-bounce'
                  style={{ animationDelay: '0.4s' }}
                ></div>
              </div>
              <p className='text-[var(--color-gray2)] text-xs'>
                {isTyping} is typing...
              </p>
            </div>
          </div>
        )}
      </div>
      <ChatInput onSendMessage={handleSendMessage} onTyping={handleTyping} />
    </div>
  )
}

export default ChatContent
