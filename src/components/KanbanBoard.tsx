import React, {useState, useEffect} from "react";
import {DndProvider} from "react-dnd";
import {HTML5Backend} from "react-dnd-html5-backend";
import Column from "./Column";
import {parseDate, CalendarDate} from "@internationalized/date";

export interface User {
    id: number;
    fullName: string;
    username: string;
    email: string;
    avatar: string;
}

export interface Task {
    id: string;
    name: string;
    description: string;
    status: ColumnType;
    users: { id: number }[];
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

export const COLUMNS = ["To Do", "In Progress", "Finished"] as const;
export type ColumnType = (typeof COLUMNS)[number];

const mockUsers: User[] = [
    {
        id: 1,
        fullName: "User 1",
        username: "user1",
        email: "user1@example.com",
        avatar: "https://i.pravatar.cc/150?u=user1"
    },
    {
        id: 2,
        fullName: "User 2",
        username: "user2",
        email: "user2@example.com",
        avatar: "https://i.pravatar.cc/150?u=user2"
    },
    {
        id: 3,
        fullName: "User 3",
        username: "user3",
        email: "user3@example.com",
        avatar: "https://i.pravatar.cc/150?u=user3"
    },
    {
        id: 4,
        fullName: "User 4",
        username: "user4",
        email: "user4@example.com",
        avatar: "https://i.pravatar.cc/150?u=user4"
    },
    {
        id: 5,
        fullName: "User 5",
        username: "user5",
        email: "user5@example.com",
        avatar: "https://i.pravatar.cc/150?u=user5"
    },
    {
        id: 6,
        fullName: "User 6",
        username: "user6",
        email: "user6@example.com",
        avatar: "https://i.pravatar.cc/150?u=user6"
    },
];

const mockTasks: Task[] = [
    {
        id: "1",
        name: "Design UI Mockups",
        description: "Create wireframes for all main screens",
        status: "To Do",
        users: [{id: 1}, {id: 2}],
        startDate: "2025-06-20",
        endDate: "2025-06-25",
        teamId: "team1"
    },
    {
        id: "2",
        name: "Implement Auth System",
        description: "Set up JWT authentication",
        status: "In Progress",
        users: [{id: 3}],
        startDate: "2025-06-18",
        endDate: "2025-06-22",
        teamId: "team1"
    },
    {
        id: "3",
        name: "Database Optimization",
        description: "Optimize SQL queries for performance",
        status: "In Progress",
        users: [{id: 4}, {id: 5}],
        startDate: "2025-06-21",
        endDate: "2025-06-28",
        teamId: "team1"
    },
    {
        id: "4",
        name: "Write Unit Tests",
        description: "Add unit tests for backend APIs",
        status: "To Do",
        users: [{id: 2}, {id: 6}],
        startDate: "2025-06-23",
        endDate: "2025-06-30",
        teamId: "team1"
    },
    {
        id: "5",
        name: "Deploy to Production",
        description: "Deploy latest version to production server",
        status: "Finished",
        users: [{id: 1}, {id: 3}, {id: 5}],
        startDate: "2025-06-15",
        endDate: "2025-06-17",
        teamId: "team1"
    },
];

interface KanbanBoardProps {
    kanbanItems?: Task[]
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ kanbanItems }) => {
    const [taskData, setTaskData] = useState<Record<ColumnType, Task[]>>({
        "To Do": [],
        "In Progress": [],
        "Finished": [],
    });

    useEffect(() => {
        if (kanbanItems) {
            console.log("Kanban items from UserDashboard:", kanbanItems);
        }
    }, [kanbanItems]);

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [form, setForm] = useState<TaskFormState>({
        title: "",
        description: "",
        users: [],
        dateRange: {start: parseDate("2025-06-20"), end: parseDate("2025-06-27")},
    });

    useEffect(() => {
        const initialTaskData: Record<ColumnType, Task[]> = {
            "To Do": [],
            "In Progress": [],
            "Finished": [],
        };
        mockTasks.forEach((task) => {
            initialTaskData[task.status].push(task);
        });
        setTaskData(initialTaskData);
    }, []);

    const handleAddTask = () => {
        if (!form.title || !form.users.length || !form.dateRange.start || !form.dateRange.end) {
            alert("Please fill all required fields");
            return;
        }

        const newTask: Task = {
            id: Math.random().toString(36).slice(2, 11),
            name: form.title,
            description: form.description,
            status: "To Do",
            users: form.users.map((user) => ({id: user.id})),
            startDate: form.dateRange.start.toString(),
            endDate: form.dateRange.end.toString(),
            teamId: "team1",
        };

        setTaskData((prev) => ({
            ...prev,
            "To Do": [...prev["To Do"], newTask],
        }));

        setForm({
            title: "",
            description: "",
            users: [],
            dateRange: {start: parseDate("2025-06-20"), end: parseDate("2025-06-27")},
        });
        setIsFormVisible(false);
    };

    const handleDrop = (item: Task, newColumn: ColumnType) => {
        setTaskData((prev) => {
            const next: Record<ColumnType, Task[]> = {
                "To Do": prev["To Do"].filter((t) => t.id !== item.id),
                "In Progress": prev["In Progress"].filter((t) => t.id !== item.id),
                "Finished": prev["Finished"].filter((t) => t.id !== item.id),
            };
            next[newColumn] = [...next[newColumn], {...item, status: newColumn}];
            return next;
        });
    };

    return (
        <DndProvider backend={HTML5Backend}>
            <div
                className="flex flex-col w-full h-full gap-4 p-4 bg-background2 rounded-2xl border-1 border-gray3 overflow-hidden">

                {/* Header */}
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

                {/* Columns */}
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
                            members={mockUsers}
                            setTaskData={setTaskData}
                        />
                    ))}
                </div>
            </div>
        </DndProvider>
    );
};

export default KanbanBoard;
