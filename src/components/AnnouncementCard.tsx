import {Chip, Button} from "@heroui/react"

const AnnouncementCard = () => {
  return (
    <div className='w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4'>
        <div className='w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4'>
            <p className="text-white text-[16px] font-normal">Residue BBQ Party</p>
            <Chip color="secondary" variant="flat" className="dark">Event</Chip>
        </div>
        <p className="text-gray2 text-[16px] font-normal">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p>
        <div className='w-full h-auto flex flex-row justify-between items-center'>
            <div className='w-auto h-auto fle flex-col justify-center items-center'>
                <p className="text-gray2 text-[14px] font-normal">On - Jun 27, 2025</p>
                <p className="text-gray2 text-[14px] font-normal">To - All Members</p>
            </div>
            <Button size="sm" className="dark !border-1 !border-stroke rounded-[8px] bg-background3 hover:bg-background1">
                Mark as Read
            </Button>
        </div>
    </div>
  )
}

export default AnnouncementCard
