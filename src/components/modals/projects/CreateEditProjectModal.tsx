import React from "react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react"

const CreateEditProjectModal = ({ isOpen, onOpenChange, selectedItem, module }) => {
    return (
        <>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
            <ModalContent className="rounded-[16px] bg-background3">
            {(onClose) => (
                <>
                <ModalHeader className="flex flex-col gap-1 text-white">Project Create & Edit Modal</ModalHeader>
                <ModalBody>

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

export default CreateEditProjectModal