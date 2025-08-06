import {Chip, Avatar, AvatarGroup} from "@heroui/react"

const ActivityLogCard = () => {
  return (
    <div className="w-full h-auto flex flex-row justify-between items-center gap-4">
        <div className='w-2/3 h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4'>
            <div className='w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4'>
                <div className="w-auto h-full flex flex-col justify-start items-start gap-0">
                    <p className="text-white text-[16px] font-normal">May 07, 2025</p>
                    <p className="text-gray2 text-[14px] font-normal">Cloud ERP - Sales Module</p>
                </div>
                <Chip color="warning" variant="flat" className="dark">In Review</Chip>
            </div>
            <div className="w-full h-auto flex flex-col justify-start items-start gap-2 pl-4 pb-2">
                <li className="text-gray2 text-[16px] font-normal"> Feature Development </li>
                <li className="text-gray2 text-[16px] font-normal"> Bug Fixing & Code Review </li>
                <li className="text-gray2 text-[16px] font-normal"> Database Management </li>
                <li className="text-gray2 text-[16px] font-normal"> Collaboration & Stand ups </li>
            </div>
        </div>
        <div className="w-1/3 h-full bg-background3 border-1 border-stroke rounded-[16px] p-4">
            <div className='w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4'>
                <div className="w-auto h-full flex flex-col justify-start items-start gap-0">
                    <p className="text-white text-[16px] font-normal">Performance</p>
                    <p className="text-gray2 text-[14px] font-normal">Depends on tasks and attendance</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ActivityLogCard
