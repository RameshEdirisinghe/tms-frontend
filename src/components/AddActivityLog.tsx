import { useState, useRef } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Select,
  SelectItem,
  Input,
} from "@heroui/react";
import { Trash } from "lucide-react";

const AddActivityModal = ({ open, onClose }) => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activities, setActivities] = useState([""]); // first input field
  const inputRefs = useRef([]); // store refs for all inputs

  // Handle activity input changes
  const handleActivityChange = (index, value) => {
    const newActivities = [...activities];
    newActivities[index] = value;
    setActivities(newActivities);
  };

  // Handle Enter key → add new text field & focus
  const handleKeyDown = (index, e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // prevent form submit / newline
      if (index === activities.length - 1) {
        setActivities((prev) => [...prev, ""]);
        setTimeout(() => {
          const nextIndex = index + 1;
          if (inputRefs.current[nextIndex]) {
            inputRefs.current[nextIndex].focus();
          }
        }, 50); // small delay so new input mounts
      }
    }
  };

  // Delete activity field
  const handleDelete = (index) => {
    const newActivities = activities.filter((_, i) => i !== index);
    setActivities(newActivities.length ? newActivities : [""]); // keep at least one
  };

  // Save activity log
  const handleSave = async () => {
    const payload = {
      projectId: selectedProject,
      activities: activities.filter((a) => a.trim() !== ""),
    };

    onClose();
    console.log(payload);
  };

  return (
    <Modal isOpen={open} onClose={onClose} size="lg" className="dark">
      <ModalContent className="bg-background2 text-white border border-stroke rounded-2xl">
        <ModalHeader className="text-lg font-semibold">
          Add Activity Log
        </ModalHeader>

        <ModalBody className="flex flex-col gap-4">
          {/* Project Dropdown */}
          <div className="flex items-center justify-between">
            <Select
              label="Select Project"
              className="w-2/3"
              selectedKeys={selectedProject ? [selectedProject] : []}
              onChange={(e) => setSelectedProject(e.target.value)}
            >
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </Select>
            {selectedProject && (
              <span className="ml-4 px-3 py-2 bg-primary text-white rounded-lg text-sm">
                {projects.find((p) => p.id === selectedProject)?.name}
              </span>
            )}
          </div>

          {/* Dynamic Activity Inputs */}
          <div className="flex flex-col gap-3">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  ref={(el) => (inputRefs.current[index] = el)}
                  variant="bordered"
                  placeholder={`Activity ${index + 1}`}
                  value={activity}
                  onChange={(e) =>
                    handleActivityChange(index, e.target.value)
                  }
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="flex-1 bg-background2 border-gray-600"
                />
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  className="text-red-400 hover:bg-red-500/20"
                  onClick={() => handleDelete(index)}
                >
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </ModalBody>

        <ModalFooter>
          <Button
            variant="light"
            className="text-gray-400"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="bg-primary text-white hover:bg-primaryShade"
            onClick={handleSave}
          >
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddActivityModal;
