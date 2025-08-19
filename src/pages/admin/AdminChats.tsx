import React from 'react'
import ChatHeader from '../../components/chat/ChatHeader'
import ChatSidebar from '../../components/chat/ChatSidebar'
import ChatContent from '../../components/chat/ChatContent'

const AdminChats: React.FC = () => {
  return (
    <div className='w-full h-full bg-background2 rounded-[16px] border-1 border-stroke flex flex-col justify-start items-center text-white p-6'>
      <ChatHeader />
      <div className='w-full h-full mt-3.5 bg-[var(--color-background2] rounded-[16px] border border-[var(--color-stroke)] flex flex-row text-[var(--color-white)] overflow-hidden'>
        <ChatSidebar />
        <ChatContent />
      </div>
    </div>
  )
}

export default AdminChats