import React from 'react'

const ChatHeader: React.FC = () => {
  return (
    <div className='w-full h-auto flex flex-row justify-between items-center'>
      <div className='w-full h-auto flex flex-col justify-center items-start'>
        <p className="text-white text-[18px] font-semibold">Chat</p>
        <p className="text-gray2 text-[14px] font-normal">Message all teams here</p>
      </div>   
    </div>
  )
}

export default ChatHeader