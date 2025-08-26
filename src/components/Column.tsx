import React, { useRef } from "react";
import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";
import {Select, SelectItem, DateRangePicker, Avatar, Button, Input, Textarea} from "@heroui/react";

import type {
    ColumnType,
    Task,
    TaskFormState,
    User,
} from "./KanbanBoard";
import {Minus, Plus} from "lucide-react";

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

    const dropRef = useRef<HTMLDivElement>(null);
    drop(dropRef);

    return (
        <div
            ref={dropRef}
            className={`flex flex-col p-4 rounded-2xl bg-background2 transition-colors ${
                isOver ? "border-1 border-primary" : "border-1 border-gray3"
            }`}
            style={{

                overflow: "hidden",
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    {isAddTaskAllowed && (
                        <button
                            className="w-6 h-6 mr-2 flex items-center justify-center
                                     text-gray1 bg-background2 border-1 border-gray3
                                     rounded-full hover:bg-primary hover:text-white"
                            onClick={() => setIsFormVisible(!isFormVisible)}
                        >
                            {isFormVisible ? <Minus size={14} /> : <Plus size={14} />}
                        </button>

                    )}
                    <p className="text-base font-semibold text-white truncate">{title}</p>
                </div>
                <span className="flex items-center justify-center w-7 h-7 text-xs font-medium text-gray1 bg-background3 border-1 border-gray3 rounded-full">
                  {tasks.length}
                </span>
            </div>

            {/* Task Form */}
            {isAddTaskAllowed && isFormVisible && (
                <div className="flex flex-col gap-3 p-3 mb-4 bg-background2 rounded-lg shadow-inner">
                    {/* Task Name */}
                    <Input
                        isRequired
                        placeholder="Task Name"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="dark"
                        classNames={{
                            inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]"
                        }}
                    />

                    {/* Description */}
                    <Textarea
                        placeholder="Description"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        minRows={3}
                        className="dark"
                        classNames={{
                            inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]"
                        }}
                    />

                    {/* Assigned Users */}
                    <Select
                        items={members}
                        label="Assigned to"
                        selectedKeys={new Set(form.users.map((u) => u.id.toString()))}
                        selectionMode="multiple"
                        className="dark"
                        classNames={{
                            trigger: "bg-background3 text-white border-gray-600 py-2 hover:bg-background3",
                            value: "flex items-center gap-2 overflow-x-auto scrollbar-hide",
                            listbox: "bg-background3 text-white",
                            popoverContent: "bg-background3 border-gray-600",
                        }}
                        onSelectionChange={(keys) => {
                            const selectedUsers = Array.from(keys)
                                .map((k) => members.find((u) => u.id === Number(k)))
                                .filter(Boolean) as User[];
                            setForm((prev) => ({ ...prev, users: selectedUsers }));
                        }}
                        renderValue={(items) => {
                            const visibleItems = items.slice(0, 1);
                            const remainingCount = items.length - visibleItems.length;
                            return (
                                <div className="flex items-center gap-2 w-full">
                                    {visibleItems.map((item) => {
                                        const user = item.data as User;
                                        return (
                                            <div key={user.id} className="flex items-center gap-2">
                                                <Avatar radius="full" size="sm" src={user.avatar} />
                                                <span className="text-sm truncate text-white">{user.fullName}</span>
                                            </div>
                                        );
                                    })}
                                    {remainingCount > 0 && (
                                        <span className="text-sm text-gray-400">+{remainingCount} more</span>
                                    )}
                                </div>
                            );
                        }}
                    >
                        {(user) => (
                            <SelectItem key={user.id} textValue={user.fullName} className="dark" classNames={{wrapper: "hover:bg-background3"}}> 
                                <div className="flex items-center gap-2">
                                    <Avatar radius="full" size="sm" src={user.avatar} />
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm truncate text-white">{user.fullName}</span>
                                        <span className="text-xs text-gray-400 truncate">{user.email}</span>
                                    </div>
                                </div>
                            </SelectItem>
                        )}
                    </Select>

                    {/* Task Date */}
                    <DateRangePicker
                        label="Task Date Range"
                        value={form.dateRange}
                        onChange={(value) => value && setForm({ ...form, dateRange: value })}
                        className="dark"
                        classNames={{
                            inputWrapper: "bg-background3",
                            calendarContent: "dark",
                            popoverContent: "dark"
                        }}
                        isRequired
                    />

                    {/* Buttons */}
                    <div className="flex gap-2 mt-1 w-full justify-between">
                        <Button
                            className="bg-primary text-white"
                            disabled={
                                !form.title || !form.users.length || !form.dateRange.start || !form.dateRange.end
                            }
                            onClick={handleAddTask}
                        >
                            + Add Task
                        </Button>
                        <Button
                            variant="flat"
                            className="bg-background3 text-white grow"
                            onClick={() => setIsFormVisible(false)}
                        >
                            Cancel
                        </Button>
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
                            setTaskData={() => {}}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default Column;
