import React, { useState, useEffect, use } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import Column from "./Column";
import { parseDate, CalendarDate } from "@internationalized/date";
import { getKanbanItemsByTeam, addKanbanItem, changeStatus } from "../services/kanbanService";
import { getCurrentUser } from "../services/userService";
import io from "socket.io-client";
import PermissionDeniedModal from "./modals/PermissionDeniedModal";

// -------------------- Interfaces --------------------
export interface User {
  id: string; // Maps to _id from teamId.members
  fullName: string;
  username?: string; // Optional, as not provided in teamId.members
  email?: string; // Optional, as not provided in teamId.members
  avatar: string; // Maps to profilePic
}

export interface Task {
  id: string;
  name: string;
  description: string;
  status: ColumnType;
  users: { id: string }[];
  startDate: string;
  endDate: string;
  teamId: string;
}

export interface TaskFormState {
  title: string;
  description: string;
  users: User[];
  dateRange: {
    start: CalendarDate;
    end: CalendarDate;
  };
}

// Interface for teamId structure (for backend response)
interface Team {
  _id: string;
  name: string;
  members?: User[];
}

// Interface for creating new Kanban items (without _id)
export interface KanbanItemInput {
  teamId: string; // Backend expects string _id
  title: string;
  description?: string;
  assignedTo?: string[];
  assignedBy?: string;
  supervisorId?: string;
  status?: string;
  tags?: string[];
  priority?: string;
  startDate?: string;
  dueDate?: string;
  createdBy?: string;
}

// Interface for Kanban items returned from the backend (with _id)
export interface KanbanItem extends KanbanItemInput {
  _id: string;
  teamId: Team; // Backend returns full team object
}

export const COLUMNS = ["To Do", "In Progress", "Finished"] as const;
export type ColumnType = (typeof COLUMNS)[number];

// -------------------- Helper --------------------
const formatDate = (date: CalendarDate) =>
  `${date.year}-${String(date.month).padStart(2, "0")}-${String(date.day).padStart(2, "0")}`;

// -------------------- Component --------------------
const KanbanBoard: React.FC = () => {
  const storedTeamId = localStorage.getItem('teamid');
  const storedUserId = localStorage.getItem('UserId');
  const [taskData, setTaskData] = useState<Record<ColumnType, Task[]>>({
    "To Do": [],
    "In Progress": [],
    "Finished": [],
  });
  const [members, setMembers] = useState<User[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [form, setForm] = useState<TaskFormState>({
    title: "",
    description: "",
    users: [],
    dateRange: { start: parseDate("2025-06-20"), end: parseDate("2025-06-27") },
  });
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const modalText = "Only assigned user, assigner or supervisor can update status"
  

  // -------------------- Fetch Tasks and Members --------------------
  const API_URL = import.meta.env.VITE_API_URL
  useEffect(() => {
      const socket = io(API_URL, {
    reconnection: true,
    reconnectionAttempts: 5,
  });

    const fetchData = async () => {
      try {
        const user = await getCurrentUser();
        const teamId = user.teamId?._id;
        const userId = user._id;

        if (!teamId || !userId) {
          console.error("Team ID or User ID is undefined");
          // alert("Unable to fetch data: No team ID or user ID found");
          return;
        }

        // Set members from teamId.members
        const teamMembers = user.teamId?.members || [];
        console.log("Fetched team members:", teamMembers); // Debug members
        setMembers(
          teamMembers.map((m: any) => ({
            id: m._id,
            fullName: m.fullName,
            username: m.username || `user-${m._id}`,
            email: m.email || `unknown-${m._id}@example.com`,
            avatar: m.profilePic || "https://i.pravatar.cc/150?img=1",
          }))
        );

        // Fetch tasks
        const fetched: KanbanItem[] = await getKanbanItemsByTeam(teamId);
        console.log("Fetched tasks:", fetched); // Debug tasks

        const tasks: Task[] = fetched.map((t: KanbanItem) => ({
          id: t._id,
          name: t.title,
          description: t.description || "",
          status: (COLUMNS.includes(t.status as any) ? t.status : "To Do") as ColumnType,
          users: (t.assignedTo || []).map((userId: string) => ({ id: userId })),
          startDate: t.startDate?.split("T")[0] || formatDate(parseDate("2025-06-20")),
          endDate: t.dueDate?.split("T")[0] || formatDate(parseDate("2025-06-27")),
          teamId: t.teamId._id,
        }));

        const initialTaskData: Record<ColumnType, Task[]> = {
          "To Do": [],
          "In Progress": [],
          "Finished": [],
        };
        tasks.forEach((task) => initialTaskData[task.status].push(task));
        setTaskData(initialTaskData);
      } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to fetch tasks or team members");
      }
    };
    fetchData();

    socket.on('connect', () => console.log('Connected to socket:', socket.id));
    socket.on('disconnect', () => console.log('Disconnected from socket'));
    socket.on('connect_error', (err) => console.error('Connection error:', err));
    socket.on('kanbanUpdate', (updatedItem: KanbanItem) => {      
      console.log("Recived kanban update from socket", updatedItem);

      const updatedTask: Task = {
        id: updatedItem._id,
        name: updatedItem.title,
        description: updatedItem.description || "",
        status: (COLUMNS.includes(updatedItem.status as any) ? updatedItem.status : "To Do") as ColumnType,
        users: (updatedItem.assignedTo || []).map((userId: string) => ({ id: userId })),
        startDate: updatedItem.startDate?.split("T")[0] || formatDate(parseDate("2025-06-20")),
        endDate: updatedItem.dueDate?.split("T")[0] || formatDate(parseDate("2025-06-27")),
        teamId: updatedItem.teamId._id,
      };

      setTaskData((prev) => {
        const next: Record<ColumnType, Task[]> = {
          "To Do": prev["To Do"].filter((t) => t.id !== updatedTask.id),
          "In Progress": prev["In Progress"].filter((t) => t.id !== updatedTask.id),
          "Finished": prev["Finished"].filter((t) => t.id !== updatedTask.id),
        };
        next[updatedTask.status] = [...next[updatedTask.status], updatedTask];
        return next;
      });      
    })

    return () => {
      socket.disconnect();
    };
  }, []);

  // -------------------- Add Task --------------------
  const handleAddTask = async () => {
    if (!form.title || !form.users.length || !form.dateRange.start || !form.dateRange.end) {
      console.log("Form validation failed:", { title: form.title, users: form.users, dateRange: form.dateRange }); // Debug form
      alert("Please fill all required fields");
      return;
    }

    try {
      const user = await getCurrentUser();
      const teamId = user.teamId?._id;
      const userId = user._id;

      if (!teamId || !userId) {
        console.error("Team ID or User ID is unavailable", { teamId, userId });
        alert("Team ID or User ID is unavailable");
        return;
      }

      // Log selected users for debugging
      console.log("Selected users for new task:", form.users);

      // Prepare task for backend
      const newTask: KanbanItemInput = {
        title: form.title,
        description: form.description,
        status: "To Do",
        assignedTo: form.users.map((u) => u.id),
        assignedBy: userId,
        supervisorId: userId,
        createdBy: userId,
        teamId: teamId, // Send string _id
        startDate: new Date(formatDate(form.dateRange.start)).toISOString(),
        dueDate: new Date(formatDate(form.dateRange.end)).toISOString(),
      };

      // Save task to backend
      const savedTask: KanbanItem = await addKanbanItem(newTask);
      console.log("Saved task from backend:", savedTask); // Debug backend response

      // Map saved task to frontend Task type
      const frontendTask: Task = {
        id: savedTask._id,
        name: savedTask.title,
        description: savedTask.description || "",
        status: (savedTask.status || "To Do") as ColumnType,
        users: (savedTask.assignedTo || []).map((userId: string) => ({ id: userId })),
        startDate: savedTask.startDate?.split("T")[0] || formatDate(form.dateRange.start),
        endDate: savedTask.dueDate?.split("T")[0] || formatDate(form.dateRange.end),
        teamId: savedTask.teamId._id,
      };

      // Update local state
      setTaskData((prev) => ({
        ...prev,
        "To Do": [...prev["To Do"], frontendTask],
      }));

      // Reset form
      setForm({
        title: "",
        description: "",
        users: [],
        dateRange: { start: parseDate("2025-06-20"), end: parseDate("2025-06-27") },
      });
      setIsFormVisible(false);
    } catch (error) {
      console.error("Error adding task:", error);
      alert("Failed to add task. Please try again.");
    }
  };

  // -------------------- Drag & Drop --------------------
  const handleDrop = async (item: Task, newColumn: ColumnType) => {
    try {
      const user = await getCurrentUser();
      const changerId = user._id;

      if (!changerId) {
        console.error("User ID is unavailable");
        alert("User ID is unavailable");
        return;
      }

      // Update backend status
    console.log(`Attempting to change status of task ${item.id} to ${newColumn}`);
    const response = await changeStatus(item.id, newColumn, changerId);
    console.log(`Status change response:`, response);

      // Update frontend state
      setTaskData((prev) => {
        const next: Record<ColumnType, Task[]> = {
          "To Do": prev["To Do"].filter((t) => t.id !== item.id),
          "In Progress": prev["In Progress"].filter((t) => t.id !== item.id),
          "Finished": prev["Finished"].filter((t) => t.id !== item.id),
        };
        next[newColumn] = [...next[newColumn], { ...item, status: newColumn }];
        return next;
      });
    } catch (error) {
      console.error("Failed to update task status:", error);
      setShowPermissionModal(true);
    }
  };

  // -------------------- Render --------------------
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col w-full h-full gap-4 p-4 bg-background2 rounded-2xl border border-gray3 overflow-hidden">
        <div className="flex flex-row justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-white">Task Board</h2>
            <p className="text-sm text-gray2">Kanban task management board</p>
          </div>
          <button
            className="px-4 py-3 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primaryShade"
            onClick={() => setIsFormVisible(true)}
          >
            + New Task
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full h-full overflow-hidden">
          {COLUMNS.map((col) => (
            <Column
              key={col}
              title={col}
              tasks={taskData[col]}
              onDrop={handleDrop}
              handleAddTask={handleAddTask}
              form={form}
              setForm={setForm}
              isAddTaskAllowed={col === "To Do"}
              isFormVisible={isFormVisible}
              setIsFormVisible={setIsFormVisible}
              members={members}
              setTaskData={setTaskData}
            />
          ))}
        </div>
      </div>

      <PermissionDeniedModal isOpen={showPermissionModal} onClose={() => setShowPermissionModal(false)} text={modalText}/>
    </DndProvider>

    
  );
};

export default KanbanBoard;