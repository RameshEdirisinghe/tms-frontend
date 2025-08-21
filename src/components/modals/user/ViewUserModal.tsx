import React from "react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react"

const ViewUserModal = ({ isOpen, onOpenChange, selectedItem, module }) => {
    return (
        <>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} className="rounded-[16px] bg-background3" size="2xl">
            <ModalContent>
            {(onClose) => (
                <>
                <ModalHeader className="flex flex-col gap-1 text-white">{selectedItem?.fullName}</ModalHeader>
                <ModalBody className="bg-background3 grid grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Full Name</p>
                        <p className="text-white text-[14px]">{selectedItem?.fullName}</p>
                    </div>
                    {/* Email */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Email</p>
                        <p className="text-white text-[14px]">{selectedItem?.email}</p>
                    </div>
                    {/* Phone */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Phone Number</p>
                        <p className="text-white text-[14px]">{selectedItem?.contactNumber}</p>
                    </div>
                    {/* University */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">University</p>
                        <p className="text-white text-[14px]">{selectedItem?.university}</p>
                    </div>
                    {/* Job Role */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Job Role</p>
                        <p className="text-white text-[14px]">{selectedItem?.jobRole}</p>
                    </div>
                    {/* Position */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-0 border-1 border-stroke rounded-[12px]">
                        <p className="text-gray1 text-[12px]">Position</p>
                        <p className="text-white text-[14px]">{selectedItem?.position}</p>
                    </div>
                    {/* User Role */}
                    <div className="w-full h-auto py-2 px-3 flex bg-background2 flex-col justify-center items-start gap-1 border-1 border-stroke rounded-[12px] col-span-2">
                        <p className="text-gray1 text-[12px]">User Role</p>
                        <p className="text-[14px] text-green-500">{selectedItem?.userRole}</p>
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

export default ViewUserModal
