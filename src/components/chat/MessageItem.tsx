import React, { useState } from 'react';
import { Info, Check, CheckCheck } from 'lucide-react';

interface MessageItemProps {
  type: 'sent' | 'received';
  text: string;
  time: string;
  delivered?: boolean;
  sender?: string;
  senderAvatar?: string;
  showAvatar?: boolean; // New prop to control avatar visibility
  edited?: boolean;
  deleted?: boolean;
  onEdit?: (newText: string) => void;
  onDelete?: (deleteFor: 'self' | 'everyone') => void;
  readTime?: string;
  deliveredTime?: string;
}

const MessageItem: React.FC<MessageItemProps> = ({
  type,
  text,
  time,
  delivered,
  sender,
  senderAvatar,
  showAvatar = false, // Default to false
  edited,
  deleted,
  onEdit,
  onDelete,
  readTime,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);
  const [showMenu, setShowMenu] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const handleEditSubmit = () => {
    if (editText.trim() && onEdit) {
      onEdit(editText);
      setIsEditing(false);
    }
  };

  const handleDelete = (deleteFor: 'self' | 'everyone') => {
    if (onDelete) {
      onDelete(deleteFor);
    }
    setShowMenu(false);
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
    setShowInfo(false);
  };

  const handleMouseEnter = () => {
    setShowInfo(true);
    setShowMenu(false);
  };

  const handleMouseLeave = () => {
    setShowInfo(false);
  };

  const teamMembers = [
    { name: 'Sarah Johnson', readTime: '1:45pm' },
    { name: 'Lisa Davis', readTime: '1:45pm' },
    { name: 'Robert Taylor', readTime: '1:45pm' },
    { name: 'James Brown', readTime: '1:45pm' },
  ];

  return (
    <div className={`flex ${type === 'sent' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
      {/* Only show avatar if showAvatar is true (for group chats) */}
      {type === 'received' && !deleted && senderAvatar && showAvatar && (
        <div className='relative'>
          <img
            src={senderAvatar}
            className='w-8 h-8 rounded-full'
            alt={`${sender}'s avatar`}
          />
          <div className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[var(--color-background2)]'></div>
        </div>
      )}
      <div className='flex items-center gap-2'>
        {type === 'sent' && !deleted && !isEditing && (
          <button
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'
          >
            <Info className='w-4 h-4' />
          </button>
        )}
        <div className={`max-w-[100%] ${type === 'sent' ? 'bg-[var(--color-primary)] text-[var(--color-white)] rounded-tr-[4px]' : 'bg-[var(--color-background3)] text-[var(--color-gray1)] rounded-tl-[4px]'} rounded-[12px] p-3 relative`}>
          {/* Show sender name only in group chats */}
          {type === 'received' && sender && !deleted && showAvatar && (
            <p className='text-[var(--color-primary)] text-[12px] font-medium mb-1'>{sender}</p>
          )}
          {isEditing ? (
            <div className='flex flex-col gap-2'>
              <input
                type='text'
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className='bg-[var(--color-background1)] text-[var(--color-white)] rounded-[8px] p-2 text-[14px] outline-none'
              />
              <div className='flex gap-2'>
                <button
                  onClick={handleEditSubmit}
                  className='text-[var(--color-primary)] text-[12px] font-medium'
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className='text-[var(--color-gray2)] text-[12px]'
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className='flex items-center gap-2'>
              <p className='text-[14px] flex-1'>{text}</p>
              {!deleted && type === 'sent' && (
                <button
                  onClick={toggleMenu}
                  className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'
                >
                  <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 24 24'>
                    <path d='M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z'/>
                  </svg>
                </button>
              )}
            </div>
          )}
          {!isEditing && (
            <div className={`flex items-center ${type === 'sent' ? 'justify-end' : 'justify-start'} gap-1 mt-1`}>
              <p className='text-[10px] text-[var(--color-gray1)]'>
                {time} {edited && !deleted && <span>(Edited)</span>}
              </p>
              {type === 'sent' && delivered && !deleted && (
                readTime ? (
                  <CheckCheck className='w-4 h-4 text-[var(--color-gray1)]' />
                ) : (
                  <Check className='w-4 h-4 text-[var(--color-gray1)]' />
                )
              )}
            </div>
          )}
          {type === 'sent' && !isEditing && !deleted && showMenu && (
            <div className='absolute right-0 top-0 mt-8 bg-[var(--color-background3)] rounded-[8px] shadow-lg border border-[var(--color-stroke)] z-10'>
              <button
                onClick={() => {
                  setIsEditing(true);
                  setShowMenu(false);
                }}
                className='block w-full text-left px-4 py-2 text-[var(--color-white)] text-[12px] hover:bg-[var(--color-primaryShade)]'
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete('everyone')}
                className='block w-full text-left px-4 py-2 text-[var(--color-white)] text-[12px] hover:bg-[var(--color-primaryShade)]'
              >
                Delete for Everyone
              </button>
            </div>
          )}
          {type === 'sent' && !isEditing && !deleted && showInfo && (
            <div
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className='absolute right-0 top-0 mt-8 bg-[var(--color-background3)] rounded-[8px] shadow-lg border border-[var(--color-stroke)] z-10'
            >
              <div className='px-4 py-2 text-[var(--color-white)] text-[12px]'>
                {teamMembers.map((member) => (
                  <p key={member.name} className='flex items-center gap-1'>
                    {member.name} Read: {readTime || member.readTime} <CheckCheck className='w-4 h-4' />
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageItem;