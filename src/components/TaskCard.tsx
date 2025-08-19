import React, { useState, useRef } from "react";
import { useDrag } from "react-dnd";
import {
    Avatar,
    AvatarGroup,
    Select,
    SelectItem,
    DateRangePicker,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Tooltip,
} from "@heroui/react";
import { parseDate } from "@internationalized/date";
import { useDateFormatter } from "@react-aria/i18n";
import { Pencil, Trash, MoreVertical } from "lucide-react";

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

interface TaskFormState {
    title: string;
    description: string;
    users: User[];
    dateRange: {
        start: ReturnType<typeof parseDate>;
        end: ReturnType<typeof parseDate>;
    };
}

const ItemType = { CARD: "card" };

interface TaskCardProps {
    task: Task;
    setTaskData: React.Dispatch<React.SetStateAction<Record<string, Task[]>>>;
    members: User[];
}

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
        users: task.users
            .map((u) => members.find((m) => m.id === u.id))
            .filter(Boolean) as User[],
        dateRange: {
            start: parseDate(task.startDate),
            end: parseDate(task.endDate),
        },
    });

    const formatter = useDateFormatter({ dateStyle: "medium" });
    const dragRef = useRef<HTMLDivElement>(null);
    drag(dragRef);

    const getUserDetails = (userId: number): User =>
        members.find((member) => member.id === userId) || {
            id: userId,
            username: "Unknown",
            fullName: "Unknown User",
            email: "unknown@example.com",
            avatar: "https://i.pravatar.cc/150?u=unknown",
        };

    const handleUpdateTask = () => {
        if (!editForm.title || !editForm.users.length || !editForm.dateRange) {
            alert("Please fill all required fields");
            return;
        }

        setTaskData((prev) => {
            const newState = { ...prev };
            for (const col in newState) {
                newState[col] = newState[col].map((t) =>
                    t.id === task.id
                        ? {
                            ...t,
                            name: editForm.title,
                            description: editForm.description,
                            users: editForm.users.map((u) => ({ id: u.id })),
                            startDate: editForm.dateRange.start.toString(),
                            endDate: editForm.dateRange.end.toString(),
                        }
                        : t
                );
            }
            return newState;
        });
        setIsEditing(false);
    };

    const handleDeleteTask = () => {
        if (!confirm("Are you sure you want to delete this task?")) return;

        setTaskData((prev) => {
            const newState = { ...prev };
            for (const col in newState) {
                newState[col] = newState[col].filter((t) => t.id !== task.id);
            }
            return newState;
        });
    };

    return (
        <div
            ref={dragRef}
            className={`bg-background3 border border-stroke rounded-xl p-4 mb-3 shadow-md transition-all ${
                isDragging ? "opacity-50" : "opacity-100"
            }`}
            style={{ cursor: "grab" }}
        >
            {isEditing ? (
                <div className="flex flex-col gap-3">
                    <input
                        className="w-full p-2 text-sm border border-stroke rounded bg-background2 text-white"
                        placeholder="Task Name"
                        type="text"
                        value={editForm.title}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    />
                    <textarea
                        className="w-full p-2 text-sm border border-stroke rounded bg-background2 text-white min-h-[80px]"
                        placeholder="Description"
                        value={editForm.description}
                        onChange={(e) =>
                            setEditForm({ ...editForm, description: e.target.value })
                        }
                    />
                    <Select
                        classNames={{
                            trigger:
                                "min-h-12 py-1 text-sm bg-background2 text-white border-stroke",
                            value:
                                "flex items-center justify-center gap-2 overflow-x-auto scrollbar-hide",
                            listbox: "bg-background2 text-white",
                            popoverContent: "bg-background2 border-stroke",
                        }}
                        items={members}
                        label="Assigned to"
                        selectedKeys={new Set(editForm.users.map((u) => u.id.toString()))}
                        renderValue={(items) => {
                            const visibleItems = items.slice(0, 1);
                            const remainingItemsCount = items.length - visibleItems.length;
                            return (
                                <div className="flex items-center justify-center w-full gap-2">
                                    {visibleItems.map((item) => {
                                        const user = item.data;
                                        if (!user) return null;
                                        return (
                                            <div key={user.id} className="flex items-center gap-2">
                                                <Avatar radius="full" size="sm" src={user.avatar} />
                                                <span className="text-sm truncate text-gray1">
                          {user.fullName}
                        </span>
                                            </div>
                                        );
                                    })}
                                    {remainingItemsCount > 0 && (
                                        <span className="text-sm text-gray2">
                      +{remainingItemsCount} more
                    </span>
                                    )}
                                </div>
                            );
                        }}
                        selectionMode="multiple"
                        onSelectionChange={(keys) => {
                            const selectedUsers = Array.from(keys)
                                .map((k) => members.find((u) => u.id === Number(k)))
                                .filter(Boolean) as User[];
                            setEditForm((prev) => ({ ...prev, users: selectedUsers }));
                        }}
                    >
                        {(user) => (
                            <SelectItem key={user.id} textValue={user.fullName}>
                                <div className="flex items-center gap-2">
                                    <Avatar radius="full" size="sm" src={user.avatar} />
                                    <div className="flex flex-col min-w-0">
                    <span className="text-sm truncate text-gray1">
                      {user.fullName}
                    </span>
                                        <span className="text-xs text-gray2 truncate">
                      {user.email}
                    </span>
                                    </div>
                                </div>
                            </SelectItem>
                        )}
                    </Select>
                    <DateRangePicker
                        isRequired
                        aria-label="Task Date Range"
                        label="Task Date Range"
                        value={editForm.dateRange}
                        onChange={(value) => {
                            if (value) setEditForm({ ...editForm, dateRange: value });
                        }}
                        className="bg-background2 text-white border-stroke"
                    />
                    <div className="flex gap-2 mt-1">
                        <button
                            className={`flex-1 px-3 py-2 text-sm text-white rounded ${
                                editForm.title && editForm.users.length && editForm.dateRange
                                    ? "bg-primary hover:bg-primaryShade"
                                    : "bg-gray3 cursor-not-allowed"
                            }`}
                            disabled={
                                !editForm.title || !editForm.users.length || !editForm.dateRange
                            }
                            onClick={handleUpdateTask}
                        >
                            Update Task
                        </button>
                        <button
                            className="flex-1 px-3 py-2 text-sm text-white bg-gray3 rounded hover:bg-gray2"
                            onClick={() => setIsEditing(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex items-start justify-between">
                        <p className="flex-1 text-base font-semibold text-white truncate">
                            {task.name || "Untitled"}
                        </p>
                        <Dropdown>
                            <DropdownTrigger>
                                <button className="p-1 text-gray2 hover:text-white">
                                    <MoreVertical size={16} />
                                </button>
                            </DropdownTrigger>
                            <DropdownMenu aria-label="Task Actions">
                                <DropdownItem
                                    key="edit"
                                    startContent={<Pencil size={14} />}
                                    onClick={() => setIsEditing(true)}
                                >
                                    Edit
                                </DropdownItem>
                                <DropdownItem
                                    key="delete"
                                    color="success"
                                    startContent={<Trash size={14} />}
                                    onClick={handleDeleteTask}
                                >
                                    Delete
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>
                    </div>
                    <p className="mt-1 text-sm text-gray2 break-words line-clamp-2">
                        {task.description || "No description"}
                    </p>
                    <div className="w-full h-px my-2 bg-stroke" />
                    <div className="mt-3 space-y-1 text-sm text-gray2">
                        <p>Created: {formatter.format(new Date(task.startDate))}</p>
                        <p>Due: {formatter.format(new Date(task.endDate))}</p>
                        <p className="font-medium text-gray1">Status: {task.status}</p>
                    </div>
                    {task.users.length > 0 && (
                        <div className="flex items-center justify-end mt-3 space-x-2">
                            <AvatarGroup isBordered max={3} className="flex flex-wrap gap-2">
                                {task.users.map((user) => {
                                    const userDetails = getUserDetails(user.id);
                                    return (
                                        <Tooltip
                                            key={user.id}
                                            content={
                                                <div className="px-1 py-2">
                                                    <div className="font-bold text-small text-black">
                                                        {userDetails.fullName}
                                                    </div>
                                                </div>
                                            }
                                        >
                                            <Avatar
                                                aria-label={`Avatar of ${userDetails.fullName}`}
                                                size="sm"
                                                src={userDetails.avatar}
                                                className="cursor-pointer"
                                            />
                                        </Tooltip>
                                    );
                                })}
                            </AvatarGroup>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default TaskCard;
