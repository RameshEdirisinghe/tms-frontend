import React from 'react'
import {Avatar} from "@heroui/react"

const ProfileCard = () => {
  return (
    <div className='w-full h-[300px] rounded-[16px] bg-primary'>
        <div className='w-full h-auto flex flex-row justify-start items-start gap-4 p-6'>
            <Avatar size='lg' radius="sm" src="https://i.pravatar.cc/150?u=a04258114e29026708c" />
            <div className='w-auto h-auto flex flex-col justify-start items-start gap-2'>
                <p className='text-[22px] font-semibold text-white select-none text-center leading-5'> Jack Sparrow </p>
                <div className='w-auto h-auto flex flex-col justify-start items-start gap-0'>
                    <p className='text-[14px] font-regular text-white select-none text-center'> Full-Stack Developer </p>
                    <p className='text-[14px] font-regular text-white select-none text-center'> Internship </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProfileCard
