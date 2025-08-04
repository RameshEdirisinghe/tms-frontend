import { Chip, Button } from "@heroui/react"
import  { Eye, CalendarDays } from "lucide-react"

const RequestLeaveCard = () => {
  return (
    <div className='w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4'>
        <div className='w-full h-auto flex flex-row justify-between items-center'>
            <div className="w-auto h-full flex flex-col justify-start items-start gap-1">
                <p className="text-white text-[16px] font-normal">Request a leave</p>
                <p className="text-gray2 text-[14px] font-normal">2 full days, 2 half days remaining for this month</p>
            </div>
            <div className="w-auto h-full flex flex-row justify-end items-center gap-2">
                <Button isIconOnly aria-label="Like" className="dark bg-background2">
                    <Eye size={16} className="text-blue-500"/>
                </Button>
                <Button isIconOnly aria-label="Like" className="dark bg-background2">
                    <CalendarDays size={16} className="text-green-500"/>
                </Button>
            </div>
        </div>
        {/* <p className="text-gray2 text-[16px] font-normal">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p> */}
    </div>
  )
}

export default RequestLeaveCard
