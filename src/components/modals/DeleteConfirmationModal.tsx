import React from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from "@heroui/react";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  taskName: string;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  taskName,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      classNames={{
        base: "bg-background2 text-white rounded-xl shadow-lg",
        header: "text-lg font-semibold text-red-400",
        footer: "flex justify-end gap-3",
      }}
    >
      <ModalContent>
        <ModalHeader>Delete Task</ModalHeader>
        <ModalBody>
          <p>
            Are you sure you want to delete <span className="font-semibold text-red-400">"{taskName}"</span> ?
          </p>
          <p className="text-sm text-gray2">This action cannot be undone.</p>
        </ModalBody>
        <ModalFooter>
          <Button
            className="bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
            onPress={onClose}
          >
            Cancel
          </Button>
          <Button
            className="bg-primary text-white"
            onPress={onConfirm}
          >
            Delete
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default DeleteConfirmationModal;