import { useState, useRef, useEffect } from "react";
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
import { getProjectsByTeamId } from "../services/projectService";
import { createActivityLog } from "../services/activityLogsService";

const AddActivityModal = ({ open, onClose, onActivityAdded }) => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(""); // Initialize as empty string
  const [activities, setActivities] = useState([""]);
  const inputRefs = useRef([]);

  // Fetch projects when modal opens
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const storedTeamId = localStorage.getItem("teamid");
        if (storedTeamId) {
          const teamId = JSON.parse(storedTeamId);
          if (teamId) {
            const data = await getProjectsByTeamId(teamId);
            setProjects(data);
            setSelectedProject(""); // Reset when projects are fetched
          }
        }
      } catch (error) {
        console.error("Failed to load projects:", error);
      }
    };

    if (open) {
      fetchProjects();
    } else {
      // Reset state when modal closes
      setProjects([]);
      setSelectedProject("");
      setActivities([""]);
    }
  }, [open]);

  // Handle activity input changes
  const handleActivityChange = (index, value) => {
    const newActivities = [...activities];
    newActivities[index] = value;
    setActivities(newActivities);
  };

  // Handle Enter key to add new text field & focus
  const handleKeyDown = (index, e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (index === activities.length - 1) {
        setActivities((prev) => [...prev, ""]);
        setTimeout(() => {
          const nextIndex = index + 1;
          if (inputRefs.current[nextIndex]) {
            inputRefs.current[nextIndex].focus();
          }
        }, 50);
      }
    }
  };

  // Delete activity field
  const handleDelete = (index) => {
    const newActivities = activities.filter((_, i) => i !== index);
    setActivities(newActivities.length ? newActivities : [""]);
  };

  // Save activity log
  const handleSave = async () => {
    const payload = {
      userId: localStorage.getItem("userId"),
      projectId: selectedProject,
      tasks: activities.filter((a) => a.trim() !== ""),
      date: new Date(),
    };
    console.log("Saving payload:", payload);

    const result = await createActivityLog(payload);
    if (result) {
      // Notify parent to refresh data
      if (onActivityAdded) {
        onActivityAdded();
      }
    }

    onClose();
  };

  // Map internal Hero UI key (e.g., $.0) to project._id
  const handleSelectionChange = (keys) => {
    const key = Array.from(keys)[0] || "";

    console.log("Selected key from dropdown:", key);

    // Map internal key (e.g., $.0) to project._id
    const index = parseInt(key.replace("$.", ""), 10);
    const project = projects[index];
    const value = project ? project._id : "";
    console.log("Mapped to project._id:", value);

    setSelectedProject(value);
  };

  // Find the selected project for display
  const selectedProjectData = projects.find((p) => p._id === selectedProject);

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
              className="w-3/3"
              onSelectionChange={handleSelectionChange}
            >
              {projects.map((project, index) => (
                <SelectItem
                  key={`$.${index}`} // Use Hero UI's internal key format
                  value={project._id}
                  textValue={project.title}
                >
                  {project.title}
                </SelectItem>
              ))}
            </Select>
            {/* {selectedProject && selectedProjectData && (
              <span className="ml-4 px-3 py-2 bg-primary text-white rounded-lg text-sm">
                {selectedProjectData.title}
              </span>
            )} */}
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
                  onChange={(e) => handleActivityChange(index, e.target.value)}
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
          <Button variant="light" className="text-gray-400" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="bg-primary text-white hover:bg-primaryShade"
            onClick={handleSave}
            disabled={!selectedProject || activities.every((a) => !a.trim())}
          >
            Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddActivityModal;
