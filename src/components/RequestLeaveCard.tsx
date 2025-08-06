import { 
    Button, 
    DateRangePicker,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure, 
    Textarea,
    Select, 
    SelectItem,
} from "@heroui/react"
import  { Eye, CalendarDays } from "lucide-react"
import {parseZonedDateTime} from "@internationalized/date"
import LeaveRecordCard from "./LeaveRecordCard"

const RequestLeaveCard = () => {

    const { isOpen: isRequestModalOpen, onOpen: onOpenRequestModal, onOpenChange: onOpenChangeRequestModal } = useDisclosure()
    const { isOpen: isViewModalOpen, onOpen: onOpenViewModal, onOpenChange: onOpenChangeViewModal } = useDisclosure()

    const animals = [
        {key: "sickLeave", label: "Sick Leave"},
        {key: "casualLeave", label: "Casual Leave"},
        {key: "emergencyLeave", label: "Emergency Leave"},
        {key: "halfDay", label: "Half Day"},
    ]

    return (
        <div className='w-full h-auto bg-background3 border-1 border-stroke rounded-[16px] flex flex-col justify-start items-center p-4 gap-4'>
            <div className='w-full h-auto flex flex-row justify-between items-center'>
                <div className="w-auto h-full flex flex-col justify-start items-start gap-1">
                    <p className="text-white text-[16px] font-normal">Request a leave</p>
                    <p className="text-gray2 text-[14px] font-normal">2 full days, 2 half days remaining for this month</p>
                </div>
                <div className="w-auto h-full flex flex-row justify-end items-center gap-2">
                    <Button onPress={onOpenViewModal} isIconOnly aria-label="Like" className="dark bg-background2 hover:bg-background1">
                        <Eye size={16} className="text-blue-500"/>
                    </Button>
                    <Button onPress={onOpenRequestModal} isIconOnly aria-label="Like" className="dark bg-background2 hover:bg-background1">
                        <CalendarDays size={16} className="text-green-500"/>
                    </Button>
                </div>
            </div>

            {/* Request leave model */}
            <Modal 
                isOpen={isRequestModalOpen} 
                backdrop={'opaque'} 
                onOpenChange={onOpenChangeRequestModal} 
                className="dark"
                classNames={{
                    body: 'bg-background2'
                }}
            >
                <ModalContent>
                {(onClose) => (
                    <>
                    <ModalHeader className="flex flex-col gap-1 text-white bg-background3">Request a Leave</ModalHeader>
                    <ModalBody className="bg-background3">
                        <DateRangePicker
                            size="md"
                            hideTimeZone
                            defaultValue={{
                                start: parseZonedDateTime("2024-04-01T00:45[America/Los_Angeles]"),
                                end: parseZonedDateTime("2024-04-08T11:15[America/Los_Angeles]"),
                            }}
                            label="Request a Leave"
                            visibleMonths={2}
                            className="dark"
                            classNames={{
                                inputWrapper: "bg-background2"
                            }}
                        />
                        <Select 
                            className="w-full" 
                            label="Select a type"
                            classNames={{
                                trigger: "bg-background2",
                                selectorIcon: "text-white"
                            }}
                        >
                            {animals.map((animal) => (
                            <SelectItem key={animal.key}>{animal.label}</SelectItem>
                            ))}
                        </Select>
                        <Textarea 
                            label="Cause of Leave" 
                            placeholder="Enter the reason for leave" 
                            type="email" 
                            className=""
                            classNames={{
                                inputWrapper: "bg-background2"
                            }}
                        />
                    </ModalBody>
                    <ModalFooter className="bg-background3">
                        <Button color="danger" variant="light" onPress={onClose}>
                            Close
                        </Button>
                        <Button color="primary" onPress={onClose}>
                            Request
                        </Button>
                    </ModalFooter>
                    </>
                )}
                </ModalContent>
            </Modal>

            {/* View model */}
            <Modal 
                size="xl"
                scrollBehavior={"inside"}
                isOpen={isViewModalOpen} 
                backdrop={'opaque'} 
                onOpenChange={onOpenChangeViewModal} 
                className="dark overflow-hidden"
                classNames={{
                    body: 'bg-background2'
                }}
            >
                <ModalContent>
                {(onClose) => (
                    <>
                    <ModalHeader className="flex flex-col text-white bg-background3 1gap-1">
                        <p className="text-white text-[18px] font-semibold">Leave Records</p>
                        <p className="text-gray2 text-[14px] font-normal">2 full days, 2 half days remaining for this month</p>
                    </ModalHeader>
                    <ModalBody className="bg-background3">
                        <LeaveRecordCard/>
                        <LeaveRecordCard/>
                        <LeaveRecordCard/>
                        <LeaveRecordCard/>
                    </ModalBody>
                    <ModalFooter className="bg-background3">

                    </ModalFooter>
                    </>
                )}
                </ModalContent>
            </Modal>
        </div>
    )
}

export default RequestLeaveCard
