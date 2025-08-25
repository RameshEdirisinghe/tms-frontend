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
    Spinner,
} from "@heroui/react";
import { Trash } from "lucide-react";
import { getProjectsByTeamId } from "../services/projectService";
import { createActivityLog } from "../services/activityLogsService";

interface AddActivityModalProps {
    open: boolean;
    onClose: () => void;
    onActivityAdded?: () => void;
}

const AddActivityModal: React.FC<AddActivityModalProps> = ({
                                                               open,
                                                               onClose,
                                                               onActivityAdded,
                                                           }) => {
    const [projects, setProjects] = useState<any[]>([]);
    const [selectedProject, setSelectedProject] = useState("");
    const [activities, setActivities] = useState([""]);
    const [loading, setLoading] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Fetch projects when modal opens
    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            try {
                const storedTeamId = localStorage.getItem("teamid");
                if (!storedTeamId) return;

                const teamId = JSON.parse(storedTeamId);
                if (teamId) {
                    const data = await getProjectsByTeamId(teamId);
                    setProjects(data || []);
                    setSelectedProject(data?.[0]?._id || ""); // preselect first project
                }
            } catch (error) {
                console.error("Failed to load projects:", error);
            } finally {
                setLoading(false);
            }
        };

        if (open) {
            fetchProjects();
        } else {
            // reset when closing
            setProjects([]);
            setSelectedProject("");
            setActivities([""]);
        }
    }, [open]);

    const handleActivityChange = (index: number, value: string) => {
        const newActivities = [...activities];
        newActivities[index] = value;
        setActivities(newActivities);
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (index === activities.length - 1) {
                setActivities((prev) => [...prev, ""]);
                setTimeout(() => {
                    inputRefs.current[index + 1]?.focus();
                }, 50);
            }
        }
    };

    const handleDelete = (index: number) => {
        const newActivities = activities.filter((_, i) => i !== index);
        setActivities(newActivities.length ? newActivities : [""]);
    };

    const handleSave = async () => {
        try {
            const payload = {
                userId: localStorage.getItem("userId"),
                projectId: selectedProject,
                tasks: activities.filter((a) => a.trim() !== ""),
                date: new Date(),
            };

            const result = await createActivityLog(payload);
            if (result && onActivityAdded) {
                onActivityAdded();
            }

            onClose();
        } catch (err) {
            console.error("Error saving activity log:", err);
        }
    };

    return (
        <Modal isOpen={open} onClose={onClose} size="lg" className="dark">
            <ModalContent className="bg-background2 text-white border border-stroke rounded-2xl">
                <ModalHeader className="text-lg font-semibold">
                    Add Activity Log
                </ModalHeader>

                <ModalBody className="flex flex-col gap-4">
                    {/* Project Dropdown */}
                    {loading ? (
                        <div className="flex justify-center items-center py-6">
                            <Spinner color="primary" />
                        </div>
                    ) : (
                        <Select
                            label="Select Project"
                            className="w-full"
                            selectedKeys={selectedProject ? [selectedProject] : []}
                            onSelectionChange={(keys) =>
                                setSelectedProject(Array.from(keys)[0] as string)
                            }
                        >
                            {projects.map((project) => (
                                <SelectItem key={project._id} value={project._id}>
                                    {project.title}
                                </SelectItem>
                            ))}
                        </Select>
                    )}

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
                                    className="flex-1 bg-background2 border-gray-600 focus:border-primary"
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
