import React, { useRef } from "react";
import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";
import { Select, SelectItem, DateRangePicker, Avatar } from "@heroui/react";

import type {
    ColumnType,
    Task,
    TaskFormState,
    User,
} from "./KanbanBoard";

const ItemType = { CARD: "card" } as const;

interface ColumnProps {
    title: ColumnType;
    tasks: Task[];
    onDrop: (item: Task, newColumn: ColumnType) => void;
    handleAddTask: () => void;
    form: TaskFormState;
    setForm: React.Dispatch<React.SetStateAction<TaskFormState>>;
    isAddTaskAllowed: boolean;
    isFormVisible: boolean;
    setIsFormVisible: React.Dispatch<React.SetStateAction<boolean>>;
    members: User[];
    setTaskData: React.Dispatch<React.SetStateAction<Record<ColumnType, Task[]>>>;
}

const Column: React.FC<ColumnProps> = ({
                                           title,
                                           tasks = [],
                                           onDrop,
                                           handleAddTask,
                                           form,
                                           setForm,
                                           isAddTaskAllowed = false,
                                           isFormVisible = false,
                                           setIsFormVisible,
                                           members,
                                       }) => {
    const [{ isOver }, drop] = useDrop(
        () => ({
            accept: ItemType.CARD,
            drop: (item: Task) => onDrop(item, title),
            collect: (monitor) => ({
                isOver: monitor.isOver(),
            }),
        }),
        [title, onDrop]
    );

    // ✅ Fix: useRef for drop target
    const dropRef = useRef<HTMLDivElement>(null);
    drop(dropRef);

    return (
        <div
            ref={dropRef}
            className={`flex flex-col p-4 rounded-lg bg-background3 transition-colors ${
                isOver ? "border-2 border-green-500" : "border-2 border-transparent"
            }`}
            style={{
                minHeight: "512px",
                maxHeight: "calc(100vh - 200px)",
                overflow: "hidden",
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    {isAddTaskAllowed && (
                        <button
                            className="w-8 h-8 mr-2 text-gray-300 bg-background2 border border-gray-600 rounded-full hover:bg-gray-700"
                            onClick={() => setIsFormVisible(!isFormVisible)}
                        >
                            <span className="text-lg">{isFormVisible ? "−" : "+"}</span>
                        </button>
                    )}
                    <p className="text-base font-semibold text-white truncate">{title}</p>
                </div>
                <span className="px-2 py-1 text-xs font-medium text-gray-300 bg-gray-600 rounded-full">
          {tasks.length}
        </span>
            </div>

            {/* Task Form */}
            {isAddTaskAllowed && isFormVisible && (
                <div className="flex flex-col gap-3 p-3 mb-4 bg-background2 rounded-lg shadow-inner">
                    <input
                        required
                        className="w-full p-2 text-sm border border-gray-600 rounded bg-background3 text-white"
                        placeholder="Task Name"
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                    <textarea
                        className="w-full p-2 text-sm border border-gray-600 rounded bg-background3 text-white min-h-[80px]"
                        placeholder="Description"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />

                    <Select
                        classNames={{
                            trigger:
                                "min-h-12 py-2 text-sm bg-background3 text-white border-gray-600",
                            value:
                                "flex items-center justify-center gap-2 overflow-x-auto scrollbar-hide",
                            listbox: "bg-background3 text-white",
                            popoverContent: "bg-background3 border-gray-600",
                        }}
                        items={members}
                        label="Assigned to"
                        selectedKeys={new Set(form.users.map((u) => u.id.toString()))}
                        renderValue={(items) => {
                            const visibleItems = items.slice(0, 1);
                            const remainingItemsCount = items.length - visibleItems.length;
                            return (
                                <div className="flex items-center justify-center w-full gap-2">
                                    {visibleItems.map((item) => {
                                        const user = item.data as User | undefined;
                                        if (!user) return null;
                                        return (
                                            <div key={user.id} className="flex items-center gap-2">
                                                <Avatar radius="full" size="sm" src={user.avatar} />
                                                <span className="text-sm truncate text-white">
                          {user.fullName}
                        </span>
                                            </div>
                                        );
                                    })}
                                    {remainingItemsCount > 0 && (
                                        <span className="text-sm text-gray-400">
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
                            setForm((prev) => ({ ...prev, users: selectedUsers }));
                        }}
                    >
                        {(user) => (
                            <SelectItem key={user.id} textValue={user.fullName}>
                                <div className="flex items-center gap-2">
                                    <Avatar radius="full" size="sm" src={user.avatar} />
                                    <div className="flex flex-col min-w-0">
                    <span className="text-sm truncate text-white">
                      {user.fullName}
                    </span>
                                        <span className="text-xs text-gray-400 truncate">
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
                        value={form.dateRange}
                        onChange={(value) => {
                            if (value) setForm({ ...form, dateRange: value });
                        }}
                        className="bg-background3 text-white border-gray-600"
                    />

                    <div className="flex gap-2 mt-1">
                        <button
                            className={`flex-1 px-3 py-2 text-sm text-white rounded ${
                                form.title &&
                                form.users.length &&
                                form.dateRange.start &&
                                form.dateRange.end
                                    ? "bg-primary hover:bg-primaryShade"
                                    : "bg-gray-600 cursor-not-allowed"
                            }`}
                            disabled={
                                !form.title ||
                                !form.users.length ||
                                !form.dateRange.start ||
                                !form.dateRange.end
                            }
                            onClick={handleAddTask}
                        >
                            + Add Task
                        </button>
                        <button
                            className="flex-1 px-3 py-2 text-sm text-white bg-gray-600 rounded hover:bg-gray-700"
                            onClick={() => setIsFormVisible(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Task List */}
            <div className="flex-1 pr-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-background3">
                {tasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                        <p className="text-sm">No tasks here yet</p>
                        {isAddTaskAllowed && (
                            <button
                                className="mt-2 text-xs text-primary hover:text-primaryShade"
                                onClick={() => setIsFormVisible(true)}
                            >
                                + Add your first task
                            </button>
                        )}
                    </div>
                ) : (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            members={members}
                            setTaskData={() => {}} // 👈 if needed, inject setTaskData here
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default Column;
