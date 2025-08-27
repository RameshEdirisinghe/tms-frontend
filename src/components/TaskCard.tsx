import React, { useState, useRef, useEffect } from "react";
import { useDrag } from "react-dnd";
import TaskCardView from "./TaskCardView";
import TaskCardEdit from "./TaskCardEdit";
import { parseDate } from "@internationalized/date";

interface User {
    id: string; // Changed to string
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
    users: { id: { _id: string; email: string; fullName: string } }[];
    startDate: string;
    endDate: string;
    teamId: string;
}

interface TaskFormState {
    title: string;
    description: string;
    users: User[];
    dateRange: {
        start: ReturnType<typeof parseDate>;
        end: ReturnType<typeof parseDate>;
    };
}

interface TaskCardProps {
    task: Task;
    setTaskData: React.Dispatch<React.SetStateAction<Record<string, Task[]>>>;
    members: User[];
}

const ItemType = { CARD: "card" };

const TaskCard: React.FC<TaskCardProps> = ({ task, setTaskData, members }) => {
    const [{ isDragging }, drag] = useDrag(
        () => ({
            type: ItemType.CARD,
            item: { ...task },
            collect: (monitor) => ({
                isDragging: monitor.isDragging(),
            }),
        }),
        [task]
    );

    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<TaskFormState>({
        title: task.name,
        description: task.description,
        users: (() => {
            console.log("Task Users for task", task.id, ":", task.users);
            console.log("Members in TaskCard:", members);
            const uniqueUserIds = new Set(
                task.users.filter((u) => u && u.id && u.id._id).map((u) => u.id._id)
            );
            return Array.from(uniqueUserIds)
                .map((userId) => {
                    const member = members.find((m) => m.id === userId);
                    if (member) {
                        return {
                            ...member,
                            username: member.username || `user-${member.id}`,
                            avatar: member.avatar || "",
                        };
                    }
                    console.warn(`No member found for id: ${userId}`);
                    return null;
                })
                .filter(Boolean) as User[];
        })(),
        dateRange: {
            start: parseDate(task.startDate),
            end: parseDate(task.endDate),
        },
    });

    useEffect(() => {
        console.log("Members in TaskCard for task", task.id, ":", members);
        console.log("Edit Form Updated:", editForm);
    }, [editForm, task.id, members]);

    const dragRef = useRef<HTMLDivElement>(null);
    drag(dragRef);

    return (
        <div
            ref={dragRef}
            className={`bg-background3 border-1 border-gray3 rounded-xl p-4 mb-3 shadow-md transition-all ${
                isDragging ? "opacity-50" : "opacity-100"
            }`}
            style={{ cursor: "grab" }}
        >
            {isEditing ? (
                <TaskCardEdit
                    editForm={editForm}
                    setEditForm={setEditForm}
                    setTaskData={setTaskData}
                    task={task}
                    setIsEditing={setIsEditing}
                    members={members}
                />
            ) : (
                <TaskCardView
                    task={task}
                    setIsEditing={setIsEditing}
                    setTaskData={setTaskData}
                    members={members}
                />
            )}
        </div>
    );
};

export default TaskCard;