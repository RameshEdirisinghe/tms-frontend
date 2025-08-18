// File: src/components/common/ProfileCard.tsx
import React from 'react';
import { Avatar, AvatarGroup } from "@heroui/react";

// Export avatar data for use in other components
// eslint-disable-next-line react-refresh/only-export-components
export const teamAvatars = [
  "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  "https://i.pravatar.cc/150?u=a04258a2462d826712d",
  "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  "https://i.pravatar.cc/150?u=a04258114e29026302d",
  "https://i.pravatar.cc/150?u=a04258114e29026702d",
  "https://i.pravatar.cc/150?u=a04258114e29026708c",
];

const ProfileCard = () => {
  return (
    <div className='w-full h-auto rounded-[16px] bg-primary p-6 gap-4 flex flex-col justify-start items-start'>
      <div className='w-full h-auto flex flex-row justify-start items-start gap-4'>
        <Avatar
          className='w-[55px] h-[55px] border-1 border-white'
          radius="sm"
          src="https://i.pravatar.cc/150?u=a04258114e29026708c"
        />
        <div className='w-auto h-auto flex flex-col justify-start items-start gap-2'>
          <p className='text-[22px] font-semibold text-white select-none text-center leading-5'> Jack Sparrow </p>
          <div className='w-auto h-auto flex flex-col justify-start items-start gap-0'>
            <p className='text-[14px] font-regular text-white select-none text-center'> Full-Stack Developer </p>
            <p className='text-[14px] font-regular text-white select-none text-center'> Internship </p>
          </div>
        </div>
      </div>
      <div className='w-full h-auto flex flex-col justify-start items-start gap-2'>
        <p className='text-[16px] font-medium text-white select-none text-center'> Team Members </p>
        <AvatarGroup max={6}>
          {teamAvatars.map((avatar, index) => (
            <Avatar key={index} src={avatar} />
          ))}
        </AvatarGroup>
      </div>
      <div className='w-full h-auto bg-primaryShade rounded-[16px] flex flex-col justify-start items-start gap-1 pb-6'>
        <p className='w-full text-start text-[16px] font-normal text-white select-none p-4 border-b-1 border-primary'>
          Current Project
        </p>
        <p className='w-full text-start text-[16px] font-semibold text-white select-none px-4 py-2'>
          Cloud ERP System
        </p>
        <p className='w-full text-start text-[16px] font-normal text-gray1 select-none px-4 py-0'>
          A shorted project description will appear here
        </p>
      </div>
    </div>
  );
};

export default ProfileCard;