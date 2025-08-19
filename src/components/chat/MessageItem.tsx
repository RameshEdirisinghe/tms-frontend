import React, { useState } from 'react';
import { Info, CheckCheck, Check } from 'lucide-react';

interface MessageItemProps {
  type: 'sent' | 'received';
  text: string;
  time: string;
  delivered?: boolean;
  sender?: string;
  edited?: boolean;
  deleted?: boolean;
  readTime?: string;
  onEdit?: (newText: string) => void;
  onDelete?: (deleteFor: 'self' | 'everyone') => void;
}

const MessageItem: React.FC<MessageItemProps> = ({
  type,
  text,
  time,
  delivered,
  sender,
  edited,
  deleted,
  readTime,
  onEdit,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);
  const [showMenu, setShowMenu] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  // Calculate "minutes ago" for read time
  const calculateReadTime = () => {
    if (!readTime) return 'Not read yet';
    const now = new Date('2025-08-19T15:07:00+05:30'); // Current date/time: August 19, 2025, 3:07 PM +0530
    const readDate = new Date(`2025-08-19T${readTime}+05:30`);
    const diffMs = now.getTime() - readDate.getTime();
    const diffMinutes = Math.floor(diffMs / 1000 / 60);
    return diffMinutes > 0 ? `${diffMinutes} minutes ago` : 'Just now';
  };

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

  const toggleInfo = () => {
    setShowInfo(!showInfo);
    setShowMenu(false);
  };

  return (
    <div className={`flex ${type === 'sent' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
      {type === 'received' && !deleted && (
        <div className='relative'>
          <img src='https://i.pravatar.cc/150?img=1' className='w-8 h-8 rounded-full' alt={`${sender}'s avatar`} />
          <div className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[var(--color-background2)]'></div>
        </div>
      )}
      <div className={`max-w-[60%] ${type === 'sent' ? 'bg-[var(--color-primary)] text-[var(--color-white)] rounded-tr-[4px]' : 'bg-[var(--color-background3)] text-[var(--color-gray1)] rounded-tl-[4px]'} rounded-[12px] p-3 relative`}>
        {type === 'received' && sender && !deleted && (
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
            {type === 'sent' && !deleted && (
              <div className='flex items-center gap-1'>
                <button
                  onClick={toggleMenu}
                  className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'
                  aria-label='Message options'
                >
                  <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 24 24'>
                    <path d='M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z'/>
                  </svg>
                </button>
                <button
                  onClick={toggleInfo}
                  className='text-[var(--color-gray2)] hover:text-[var(--color-primary)]'
                  aria-label='Message info'
                >
                  <Info className='w-4 h-4' />
                </button>
              </div>
            )}
          </div>
        )}
        {!isEditing && (
          <div className={`flex items-center ${type === 'sent' ? 'justify-end' : 'justify-start'} gap-1 mt-1`}>
            <p className='text-[10px] text-[var(--color-gray1)]'>
              {time} {edited && !deleted && <span>(Edited)</span>}
            </p>
            {type === 'sent' && !deleted && (
              <>
                {readTime ? (
                  <CheckCheck className='w-4 h-4 text-green-500' aria-label='Message read' />
                ) : delivered ? (
                  <CheckCheck className='w-4 h-4 text-[var(--color-gray1)]' aria-label='Message delivered' />
                ) : (
                  <Check className='w-4 h-4 text-[var(--color-gray1)]' aria-label='Message sent' />
                )}
              </>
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
              onClick={() => handleDelete('self')}
              className='block w-full text-left px-4 py-2 text-[var(--color-white)] text-[12px] hover:bg-[var(--color-primaryShade)]'
            >
              Delete for Me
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
          <div className='absolute right-0 top-0 mt-8 bg-[var(--color-background3)] rounded-[8px] shadow-lg border border-[var(--color-stroke)] z-10 p-3 text-[var(--color-white)] text-[12px] w-48'>
            <p>Read: {readTime ? calculateReadTime() : 'Not read yet'}</p>
            {delivered && <p>Delivered: Today {time}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageItem;