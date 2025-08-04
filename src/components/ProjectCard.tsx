import React from 'react'
import {Chip, Avatar, AvatarGroup} from "@heroui/react"

const ProjectCard = () => {
  return (
    <div className='w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4'>
        <div className='w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4'>
            <p className="text-white text-[16px] font-normal">Setup Ci/CD Pipeline with GitHub</p>
            <Chip color="secondary" variant='flat' className='dark'>Ongoing</Chip>
        </div>
        <p className="text-gray2 text-[16px] font-normal">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p>
        <div className='w-full h-auto flex flex-row justify-between items-center'>
            <div className='w-auto h-auto fle flex-col justify-center items-center'>
                <p className="text-gray2 text-[14px] font-normal">Assigned - May 01, 2025</p>
                <p className="text-gray2 text-[14px] font-normal">Due - Jun 27, 2025</p>
                <p className="text-gray2 text-[14px] font-normal">Supervisor - User</p>
            </div>

            <AvatarGroup>
                <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
                <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826712d" />
                <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026302d" />
                <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026702d" />
            </AvatarGroup>
        </div>
    </div>
  )
}

export default ProjectCard
