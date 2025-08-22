import { useState, useEffect } from "react"
import {
  Button,
  Modal,
  ModalContent,
  ModalBody,
  ModalFooter,
  addToast
} from "@heroui/react"
import { OctagonAlert } from "lucide-react"
import { deleteUser } from "../../services/userService"
import { deleteTeam } from "../../services/teamService"

const DeleteModal = ({ isOpen, onOpenChange, selectedItem, module, callBack }) => {
    const deleteHandler = async (onClose) => {
        try {
            const res = module === "users" 
                ? await deleteUser(selectedItem?.userId)
                : module === "teams"
                ? await deleteTeam(selectedItem?._id)
                : null
            if(res){
                addToast({
                    title: `Successful`,
                    description: `${selectedItem?.fullName || selectedItem?.name || selectedItem?.title} deleted successfully!`,
                    color: "success",
                    variant: "flat",
                })
                callBack()
                onClose()
                return
            } 
            addToast({
                title: `Error`,
                description: `${selectedItem?.fullName || selectedItem?.name || selectedItem?.title}} deleted unsuccessfully!`,
                color: "danger",
                variant: "flat",
            })
        } catch (err) {
            console.error(`Failed to delete ${selectedItem?.fullName || selectedItem?.name || selectedItem?.title} :`, err)
        }
    }

    return (
        <Modal 
            isOpen={isOpen} 
            onOpenChange={onOpenChange} 
            backdrop="blur" 
            className="dark" 
            classNames={{ closeButton: "hidden" }}
            size="lg"
        >
            <ModalContent>
                {(onClose) => (
                <>
                    <ModalBody className="bg-background3">
                        <div className="w-full h-auto flex flex-col justify-center items-center gap-4 pt-6">
                            <OctagonAlert size={80} className="text-red-700"/>
                            <p className="text-white text-[18px] px-12 text-center">
                                Do you want to delete the { selectedItem?.fullName || selectedItem?.name || selectedItem?.title } permanently?
                            </p>
                            <p className="text-gray1 text-[16px]">
                                This action cannot undone
                            </p>
                        </div>
                    </ModalBody>
                    <ModalFooter className="w-full h-auto bg-background3 flex flex-row justify-center items-center pb-8">
                        <Button
                            color="danger"
                            className="rounded-[8px]"
                            onPress={()=>{deleteHandler(onClose)}}
                            isDisabled={selectedItem?.userRole == 'SuperAdmin'}
                        >
                            Delete
                        </Button>
                        <Button
                            className="rounded-[8px]"
                            onPress={()=>{onClose()}}
                        >
                            Cancel
                        </Button>
                    </ModalFooter>
                </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteModal