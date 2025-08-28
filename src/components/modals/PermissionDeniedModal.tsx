import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@heroui/react";
import { ShieldAlert } from "lucide-react";

interface PermissionDeniedModalProps {
  isOpen: boolean;
  onClose: () => void;
  text: string;
}

const PermissionDeniedModal: React.FC<PermissionDeniedModalProps> = ({
  isOpen,
  onClose,
  text,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      placement="center"
      classNames={{
        wrapper: "z-[9999]", // keep it on top
      }}
    >
      <ModalContent className="bg-background2 text-white rounded-2xl shadow-lg border border-background3">
        <ModalHeader className="flex items-center gap-2 text-red-400">
          <ShieldAlert size={20} />
          Permission Denied
        </ModalHeader>

        <ModalBody>
          <p className="text-sm text-gray2">
            {text}
{/*             You don’t have permission to edit this task. Please contact your
            supervisor, Your Assigner or project admin. */}
          </p>
        </ModalBody>

        <ModalFooter>
          <Button
            onPress={onClose}
            className="bg-primary text-white"
          >
            Okay
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default PermissionDeniedModal;