import { Chip, Button } from "@heroui/react"
import  { Download, Upload } from "lucide-react"

const DocumentCard = ({type}) => {
  return (
    <div className='w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4'>
        <div className='w-full h-auto flex flex-row justify-between items-center border-b-1 border-stroke pb-4'>
            <div className="w-auto h-full flex flex-col justify-start items-start gap-1">
                <p className="text-white text-[16px] font-normal">Appointment Letter</p>
                <p className="text-gray2 text-[14px] font-normal">08 May, 2025</p>
            </div>
            {
                type === 'download' ? (
                    <div className="w-auto h-full flex flex-row justify-end items-center gap-4">
                        <Chip color="default" variant="flat" className="dark bg-background2 rounded-[8px]">Download File</Chip>
                        <Button isIconOnly aria-label="Like" className="dark bg-background2 hover:bg-background1">
                            <Download size={16} className="text-green-500"/>
                        </Button>
                    </div>
                ) : (
                    <div className="w-auto h-full flex flex-row justify-end items-center gap-4">
                        <Chip color="default" variant="flat" className="dark bg-background2 rounded-[8px]">Upload File</Chip>
                        <Button isIconOnly aria-label="Like" className="dark bg-background2 hover:bg-background1">
                            <Upload size={16} className="text-yellow-500"/>
                        </Button>
                    </div>
                )
            }
        </div>
        <p className="text-gray2 text-[16px] font-normal">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
        </p>
        {/* <div className='w-full h-auto flex flex-row justify-between items-center'>
            <div className='w-auto h-auto fle flex-col justify-center items-center'>
                <p className="text-gray2 text-[14px] font-normal">Assigned - May 01, 2025</p>
                <p className="text-gray2 text-[14px] font-normal">Due - Jun 27, 2025</p>
                <p className="text-gray2 text-[14px] font-normal">Supervisor - User</p>
            </div>
        </div> */}
    </div>
  )
}

export default DocumentCard
