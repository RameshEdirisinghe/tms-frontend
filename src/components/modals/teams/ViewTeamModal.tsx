import React from "react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react"

const ViewTeamModal = ({ isOpen, onOpenChange, selectedItem, module }) => {
    console.log(selectedItem)
    return (
        <>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} className="rounded-[16px] bg-background3" size="2xl">
            <ModalContent>
            {(onClose) => (
                <>
                <ModalHeader className="flex flex-col gap-1 text-white">View {selectedItem?.name}</ModalHeader>
                <ModalBody className="bg-background3 grid grid-cols-2 gap-4">
                    {/* Team Name */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Team</p>
                        <p className="text-white text-[14px]">{selectedItem?.name}</p>
                    </div>
                    {/* Supervisor */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Supervisor</p>
                        <p className="text-white text-[14px]">{selectedItem?.supervisorId?.fullName}</p>
                    </div>
                    {/* Members */}
                    <p className="text-gray1 text-[12px] pb-2 pl-2">Members ({selectedItem?.members.length})</p>
                    <div className="w-full h-auto flex flex-col gap-2 col-span-2">
                        {
                            selectedItem?.members.map((member, idx)=>{
                                return (
                                    <div key={idx} className={` ${member?.fullName === selectedItem?.supervisorId?.fullName && 'hidden'} w-full h-auto py-4 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px] col-span-2`}>
                                        <p className="text-white text-[14px]">{member?.fullName}</p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </ModalBody>
                <ModalFooter>
                    {/* <Button color="danger" variant="light" onPress={onClose}>
                        Close
                    </Button>
                    <Button color="primary" onPress={onClose}>
                        Action
                    </Button> */}
                </ModalFooter>
                </>
            )}
            </ModalContent>
        </Modal>
        </>
    )
}

export default ViewTeamModal
