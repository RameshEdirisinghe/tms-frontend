import React from "react";
import { Select, SelectItem, DateRangePicker, Avatar } from "@heroui/react";
import { parseDate } from "@internationalized/date";

interface User {
    id: number;
    fullName: string;
    username: string;
    email: string;
    avatar: string;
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

interface TaskCardEditProps {
    editForm: TaskFormState;
    setEditForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
    setTaskData: React.Dispatch<React.SetStateAction<Record<string, Task[]>>>;
    task: Task;
    setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
    members: User[];
}

const TaskCardEdit: React.FC<TaskCardEditProps> = ({ editForm, setEditForm, setTaskData, task, setIsEditing, members }) => {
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

    return (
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
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
            />
            <Select
                classNames={{
                    trigger: "min-h-12 py-1 text-sm bg-background2 text-white border-stroke",
                    value: "flex items-center justify-center gap-2 overflow-x-auto scrollbar-hide",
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
                                        <span className="text-sm truncate text-gray1">{user.fullName}</span>
                                    </div>
                                );
                            })}
                            {remainingItemsCount > 0 && <span className="text-sm text-gray2">+{remainingItemsCount} more</span>}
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
                                <span className="text-sm truncate text-gray1">{user.fullName}</span>
                                <span className="text-xs text-gray2 truncate">{user.email}</span>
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
                    disabled={!editForm.title || !editForm.users.length || !editForm.dateRange}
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
    );
};

export default TaskCardEdit;
