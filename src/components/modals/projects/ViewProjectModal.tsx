import React from "react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react"

const ViewProjectModal = ({ isOpen, onOpenChange, selectedItem, module }) => {
    return (
        <>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} className="rounded-[16px] bg-background3">
            <ModalContent>
            {(onClose) => (
                <>
                <ModalHeader className="flex flex-col gap-1 text-white">Project View Modal</ModalHeader>
                <ModalBody className="bg-background3">

                </ModalBody>
                <ModalFooter>
                    <Button color="danger" variant="light" onPress={onClose}>
                    Close
                    </Button>
                    <Button color="primary" onPress={onClose}>
                    Action
                    </Button>
                </ModalFooter>
                </>
            )}
            </ModalContent>
        </Modal>
        </>
    )
}

export default ViewProjectModal
