import React, { useEffect, useState } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  AvatarGroup,
  Avatar,
  Tooltip,
} from "@heroui/react";
import { Pencil, Trash, MoreVertical } from "lucide-react";
import {
  deleteKanbanItem,
  getKanbanItemsByTeam,
} from "../services/kanbanService";
import { checkAssignedBy } from "../utils/kanbanHelper";
import PermissionDeniedModal from "./modals/PermissionDeniedModal";
import DeleteConfirmationModal from "./modals/DeleteConfirmationModal";

interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  avatar: string;
}

interface Task {
  id: string;
  name: string;
  description: string;
  status: string;
  users: { id: number }[];
  startDate: string;
  endDate: string;
  teamId: string;
}

interface TaskCardViewProps {
  task: Task;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  setTaskData: React.Dispatch<React.SetStateAction<Record<string, Task[]>>>;
  members: User[];
}

const TaskCardView: React.FC<TaskCardViewProps> = ({
  task,
  setIsEditing,
  setTaskData,
  members,
}) => {
  const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
  const storedTeamId = localStorage.getItem("teamid");
  const [isAssignByMe, setIsAssignByMe] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const modalText =
    "You don't have permission to edit or delete this task. Please contact your supervisor, Your Assigner or project admin";

  const getUserDetails = (userId: number): User =>
    members.find((member) => member.id === userId) || {
      id: userId,
      username: "Unknown",
      fullName: "Unknown User",
      email: "unknown@example.com",
      avatar: "https://i.pravatar.cc/150?u=unknown",
    };

  // const handleDeleteTask = () => {
  //     if (!confirm("Are you sure you want to delete this task?")) return;
  //     setTaskData((prev) => {
  //         const newState = {...prev};
  //         for (const col in newState) {
  //             newState[col] = newState[col].filter((t) => t.id !== task.id);
  //         }
  //         return newState;
  //     });
  // };

  // ===========================================================================
  // const handleDeleteTask = async () => {
  //     if (!confirm("Are you sure you want to delete this task?")) return;
  //     try {
  //         const user = await getCurrentUser();
  //         const userId = user._id;
  //         const isAuthorized = task.users.some(u => u.id === userId) ||
  //                         task.assignedBy === userId ||
  //                         task.supervisorId === userId;

  //         if (!isAuthorized) {
  //             alert("Only assigned users, assigner, or supervisor can delete this task.");
  //             return;
  //         }

  //         await deleteKanbanItem(task.id);
  //         setTaskData((prev) => ({
  //             ...prev,
  //             [task.status]: prev[task.status].filter((t) => t.id !== task.id),
  //         }));
  //         setIsEditing(false);
  //     } catch (error) {
  //         console.error("Error deleting task:", error);
  //         alert("Failed to delete task. Please try again.");
  //     }
  // };
  // ===========================================================================
  const handleDeleteTask = async () => {
    try {
      const isAssignByMe = await checkAssignedBy(task.id);
      setIsAssignByMe(isAssignByMe);

      if (!isAssignByMe) {
        setShowPermissionModal(true);
        return;
      }

      await deleteKanbanItem(task.id);
      setTaskData((prev) => ({
        ...prev,
        [task.status]: prev[task.status].filter((t) => t.id !== task.id),
      }));
      setIsEditing(false);
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Failed to delete task. Please try again.");
    }
  };

  const handleEditTask = async () => {
    try {
      const isAssignByMe = await checkAssignedBy(task.id);
      setIsAssignByMe(isAssignByMe);

      if (!isAssignByMe) {
        setShowPermissionModal(true);
        return;
      }
      setIsEditing(true);
    } catch (error) {
      console.error("Error checking permission:", error);
      setShowPermissionModal(true);
    }
  };

  return (
    <>
      <div className="flex items-start justify-between">
        <p className="flex-1 text-base font-semibold text-gray1 truncate">
          {task.name || "Untitled"}
        </p>
        <Dropdown
          className=" "
          classNames={{ content: "bg-background2 text-white" }}
        >
          <DropdownTrigger>
            <button className="p-1 text-gray2 hover:text-white">
              <MoreVertical size={16} />
            </button>
          </DropdownTrigger>
          <DropdownMenu aria-label="Task Actions">
            <DropdownItem
              key="edit"
              startContent={<Pencil size={14} />}
              onClick={handleEditTask}
              className="!hover:bg-background1 !focus:bg-background1 !text-white"
              classNames={{
                base: "rounded-[8px] hover:!bg-background3 focus:!bg-background3",
              }}
            >
              Edit
            </DropdownItem>
            <DropdownItem
              key="delete"
              startContent={<Trash size={14} />}
              onClick={() => setShowDeleteModal(true)}
              className="!hover:bg-background1 !focus:bg-background1 !text-white"
              classNames={{
                base: "rounded-[8px] hover:!bg-background3 focus:!bg-background3",
              }}
            >
              Delete
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
      <p className="text-sm text-gray2 break-words line-clamp-2">
        {task.description || "No description"}
      </p>
      <div className="w-full h-px my-2 bg-stroke" />
      <div className="mt-3 flex items-start justify-between text-xs">
        {/* Dates */}
        <div className="text-xs">
          <p className="text-gray2">
            Start: {formatter.format(new Date(task.startDate))}
          </p>
          <p className="text-gray2">
            Due: {formatter.format(new Date(task.endDate))}
          </p>
        </div>

        {/* Avatars */}
        {task.users.length > 0 && (
          <AvatarGroup max={10} className="overflow-visible px-2">
            {task.users.map((user) => {
              const userDetails = getUserDetails(user.id);
              // console.log("User Details:", userDetails.id.fullName);
              return (
                <Tooltip
                  key={userDetails.id.id}
                  classNames={{
                    content:
                      "bg-background2 text-white px-3 rounded-md text-xs",
                  }}
                  color={"default"}
                  content={userDetails.id.fullName || "Unknown"}
                  placement="bottom"
                >
                  <Avatar
                    size="sm"
                    src={userDetails.id.profilePic || undefined}
                    name={userDetails.id.fullName || "Unknown"}
                    className="
                                      cursor-pointer
                                      transition-transform duration-300
                                      hover:translate-x-2 hover:scale-105
                                      hover:z-50 relative"
                  />
                </Tooltip>
              );
            })}
          </AvatarGroup>
        )}
      </div>

      <PermissionDeniedModal
        isOpen={showPermissionModal}
        onClose={() => setShowPermissionModal(false)}
        text={modalText}
      />
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          handleDeleteTask();
          setShowDeleteModal(false);
        }}
        taskName={task.name}
      />
    </>
  );
};

export default TaskCardView;
